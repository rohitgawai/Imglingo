# Imglingo Backend Microservice (100% Non-AI)

A lightweight Python FastAPI microservice utilizing **Tesseract v5** and **OpenCV** for document OCR, table structure detection, and formatted exports.

## Key Principles
- **100% Non-AI**: No OpenAI, Anthropic, or external API bills.
- **Predictable Costs**: Runs effortlessly on a $5–$10/month single VPS (1 vCPU, 1GB RAM) handling 100,000+ monthly requests.
- **Privacy-First**: No data retention or third-party tracking.

## Quick Start (Local)

1. Ensure Tesseract OCR v5 is installed on your OS:
   - Ubuntu/Debian: `sudo apt update && sudo apt install -y tesseract-ocr tesseract-ocr-eng tesseract-ocr-spa tesseract-ocr-por tesseract-ocr-kor libgl1`
   - macOS: `brew install tesseract tesseract-lang`
   - Windows: Install via `UB-Mannheim/tesseract/wiki` and add to PATH.

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start server:
   ```bash
   uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```

## Production Docker Deployment

```dockerfile
FROM python:3.11-slim
RUN apt-get update && apt-get install -y \
    tesseract-ocr \
    tesseract-ocr-spa \
    tesseract-ocr-por \
    tesseract-ocr-kor \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```
