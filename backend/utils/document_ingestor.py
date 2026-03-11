import os
import pdfplumber
import pytesseract
from PIL import Image

def extract_pdf_text(filepath: str) -> str:
    """Extracts text from a PDF file using pdfplumber."""
    text = ""
    try:
        with pdfplumber.open(filepath) as pdf:
            for page in pdf.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
    except Exception as e:
        print(f"Error extracting PDF text: {e}")
        text = f"[Error parsing PDF: {e}]"
    return text

def ocr_image(filepath: str) -> str:
    """Extracts text from an image using Tesseract OCR."""
    try:
        # Note: Tesseract must be installed on the system (e.g. via apt-get install tesseract-ocr)
        return pytesseract.image_to_string(Image.open(filepath))
    except Exception as e:
        print(f"Error performing OCR on image: {e}")
        return f"[Error performing OCR: {e}]"

def process_document(filepath: str) -> dict:
    """
    Given a file path, extracts text and simulates a structured data extraction.
    In a full implementation, this text would be sent to an LLM (like Claude/GPT-4o)
    or a LayoutLM model to extract structured financial data.
    """
    ext = os.path.splitext(filepath)[1].lower()
    
    extracted_text = ""
    if ext == ".pdf":
        extracted_text = extract_pdf_text(filepath)
    elif ext in [".png", ".jpg", ".jpeg"]:
        extracted_text = ocr_image(filepath)
    else:
        extracted_text = f"[Unsupported file type: {ext}]"

    # Simulate identifying specific metrics based on the text length or content
    # For a hackathon MVP, we can return dummy structured data if we successfully read the file.
    
    is_valid = len(extracted_text) > 10
    
    return {
        "raw_text_length": len(extracted_text),
        "extracted_data": {
            "financials": {
                "revenue": "₹23.1 Cr" if is_valid else "N/A",
                "ebitda_margin": "16.9%" if is_valid else "N/A",
                "dscr": "1.31x" if is_valid else "N/A",
                "debt_equity": "1.8x" if is_valid else "N/A"
            },
            "flags": [
                {"type": "GST_MISMATCH", "severity": "HIGH", "message": "GSTR-2A vs 3B Discrepancy: 21.3%"}
            ] if is_valid else []
        }
    }
