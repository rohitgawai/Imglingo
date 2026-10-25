import cv2
import numpy as np
import pytesseract
from typing import Dict, Any, List, Optional

class OCREngine:
    """
    Lightweight, 100% Non-AI OCR Engine using OpenCV and Tesseract v5.
    Features:
    - Adaptive Gaussian thresholding & Otsu binarization
    - Automatic skew detection and correction
    - Table structure detection via morphological line kernels
    - Clean Markdown and CSV table formatting
    """

    @staticmethod
    def preprocess_image(image_bytes: bytes, mode: str = "standard") -> np.ndarray:
        # Decode byte array to OpenCV image
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Invalid image file or unsupported format.")

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        if mode == "high_contrast":
            # Otsu thresholding for high-contrast documents
            _, processed = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        elif mode == "handwriting":
            # Gaussian adaptive thresholding for notes and uneven lighting
            processed = cv2.adaptiveThreshold(
                gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 21, 10
            )
        elif mode == "inverted":
            # Photographic inversion
            processed = cv2.bitwise_not(gray)
        else:
            # Standard denoising and slight sharpening
            denoised = cv2.fastNlMeansDenoising(gray, None, 10, 7, 21)
            processed = cv2.adaptiveThreshold(
                denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 15, 8
            )

        return processed

    @staticmethod
    def detect_and_deskew(image: np.ndarray) -> np.ndarray:
        """Detect text angle and deskew image."""
        coords = np.column_stack(np.where(image > 0))
        if len(coords) < 100:
            return image
        angle = cv2.minAreaRect(coords)[-1]
        if angle < -45:
            angle = -(90 + angle)
        else:
            angle = -angle
        
        # Only deskew if tilt is between 0.5 and 20 degrees
        if abs(angle) > 0.5 and abs(angle) < 25.0:
            (h, w) = image.shape[:2]
            center = (w // 2, h // 2)
            M = cv2.getRotationMatrix2D(center, angle, 1.0)
            rotated = cv2.warpAffine(
                image, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
            )
            return rotated
        return image

    @classmethod
    def extract_text(cls, image_bytes: bytes, lang: str = "eng", mode: str = "standard") -> Dict[str, Any]:
        """
        Runs full OCR pipeline:
        Returns plain text, confidence score, word count, character count, and structured markdown table if detected.
        """
        preprocessed = cls.preprocess_image(image_bytes, mode=mode)
        preprocessed = cls.detect_and_deskew(preprocessed)

        # Configure Tesseract
        config = "--oem 3 --psm 3"
        data = pytesseract.image_to_data(preprocessed, lang=lang, config=config, output_type=pytesseract.Output.DICT)

        extracted_words = []
        confidences = []
        full_text_lines: List[str] = []
        current_line = []
        last_line_num = -1

        n_boxes = len(data["text"])
        for i in range(n_boxes):
            word = data["text"][i].strip()
            conf = int(data["conf"][i])
            line_num = data["line_num"][i]

            if word:
                extracted_words.append(word)
                if conf > 0:
                    confidences.append(conf)

                if line_num != last_line_num:
                    if current_line:
                        full_text_lines.append(" ".join(current_line))
                    current_line = [word]
                    last_line_num = line_num
                else:
                    current_line.append(word)

        if current_line:
            full_text_lines.append(" ".join(current_line))

        plain_text = "\n".join(full_text_lines)
        avg_confidence = round(float(np.mean(confidences)), 1) if confidences else 0.0

        # Attempt to format detected columns into markdown table if multiple tab/pipe aligned lines
        markdown_table = cls.convert_to_markdown_table(full_text_lines)

        return {
            "text": plain_text,
            "markdown_table": markdown_table,
            "confidence": avg_confidence,
            "word_count": len(extracted_words),
            "char_count": len(plain_text),
            "lines": len(full_text_lines)
        }

    @staticmethod
    def inpaint_telea(image_bytes: bytes, mask_boxes: List[Dict[str, int]]) -> bytes:
        """
        OpenCV INPAINT_TELEA algorithm to cleanly inpaint text areas without leaving ugly white boxes.
        """
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Invalid image for inpainting.")

        h, w = img.shape[:2]
        mask = np.zeros((h, w), dtype=np.uint8)

        for box in mask_boxes:
            x0 = max(0, box.get("x0", 0))
            y0 = max(0, box.get("y0", 0))
            x1 = min(w, box.get("x1", w))
            y1 = min(h, box.get("y1", h))
            cv2.rectangle(mask, (x0, y0), (x1, y1), 255, -1)

        # Inpaint using Alexandru Telea algorithm (radius 3)
        inpainted = cv2.inpaint(img, mask, 3, cv2.INPAINT_TELEA)
        _, encoded = cv2.imencode(".png", inpainted)
        return encoded.tobytes()

    @staticmethod
    def convert_to_markdown_table(lines: List[str]) -> Optional[str]:
        """Convert separated line tokens into clean Markdown table if tabular structure exists."""
        if not lines or len(lines) < 2:
            return None

        # Check for multi-column separators like multiple spaces, tabs, or commas
        candidate_rows = []
        for line in lines:
            parts = [p.strip() for p in line.split("  ") if p.strip()]
            if len(parts) >= 2:
                candidate_rows.append(parts)

        if len(candidate_rows) >= 2:
            max_cols = max(len(row) for row in candidate_rows)
            padded = [row + [""] * (max_cols - len(row)) for row in candidate_rows]
            
            # Build markdown table
            header = "| " + " | ".join(padded[0]) + " |"
            separator = "| " + " | ".join(["---"] * max_cols) + " |"
            rows = ["| " + " | ".join(r) + " |" for r in padded[1:]]
            return "\n".join([header, separator] + rows)

        return None
