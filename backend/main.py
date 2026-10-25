from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response
import io
from docx import Document
from .ocr_engine import OCREngine

app = FastAPI(
    title="Imglingo Non-AI OCR & Utility Microservice",
    description="Zero-cloud-AI, lightweight Tesseract v5 + OpenCV microservice running on predictable $5/mo VPS.",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "engine": "Tesseract v5 + OpenCV",
        "cost": "Zero Cloud AI / Flat VPS Hosting",
        "private": True
    }

@app.post("/api/ocr")
async def process_ocr(
    file: UploadFile = File(...),
    lang: str = Form("eng"),
    mode: str = Form("standard")
):
    """
    Extract text, detect tables, compute confidence scores, and return structured formats.
    100% Non-AI: uses OpenCV morphological kernels and Tesseract v5.
    """
    try:
        content = await file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Empty file uploaded.")

        # Map language codes if necessary
        lang_map = {
            "en": "eng",
            "es": "spa",
            "pt": "por",
            "ko": "kor"
        }
        tess_lang = lang_map.get(lang, lang)

        result = OCREngine.extract_text(content, lang=tess_lang, mode=mode)
        return JSONResponse(content={
            "success": True,
            "filename": file.filename,
            **result
        })
    except Exception as e:
        return JSONResponse(status_code=500, content={
            "success": False,
            "error": str(e)
        })

@app.post("/api/inpaint")
async def inpaint_image(
    file: UploadFile = File(...),
    boxes: str = Form("[]")
):
    """
    OpenCV INPAINT_TELEA endpoint to eliminate text boxes cleanly without white patches.
    """
    import json
    try:
        content = await file.read()
        parsed_boxes = json.loads(boxes)
        inpainted_png = OCREngine.inpaint_telea(content, parsed_boxes)
        return Response(content=inpainted_png, media_type="image/png")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/export/docx")
async def export_to_docx(
    text: str = Form(...),
    filename: str = Form("imglingo-ocr.docx")
):
    """Generate clean DOCX file without paywalls."""
    try:
        doc = Document()
        doc.add_heading("Imglingo Extracted Text", level=1)
        for line in text.split("\n"):
            if line.startswith("|") and "|" in line[1:]:
                # Table line
                doc.add_paragraph(line)
            else:
                doc.add_paragraph(line)

        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)

        return Response(
            content=buffer.getvalue(),
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
