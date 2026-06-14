from fastapi import APIRouter, UploadFile, File
from pydantic import BaseModel
from pypdf import PdfReader
import tempfile
from services.gemini_service import generate_answer

from services.pdf_processor import (
    store_pdf_text,
    retrieve_relevant_chunks,
)

router = APIRouter()

pdf_text = ""


class QuestionRequest(BaseModel):
    question: str


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    global pdf_text

    # Save uploaded PDF temporarily
    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".pdf"
    ) as temp_file:

        content = await file.read()
        temp_file.write(content)
        temp_path = temp_file.name

    # Extract text from PDF
    reader = PdfReader(temp_path)

    pdf_text = ""

    for page in reader.pages:
        extracted = page.extract_text()

        if extracted:
            pdf_text += extracted + "\n"

    # Store chunks
    chunks = store_pdf_text(pdf_text)

    return {
        "message": "PDF Uploaded Successfully",
        "characters_extracted": len(pdf_text),
        "chunks_created": chunks
    }


@router.post("/ask-pdf")
def ask_pdf(request: QuestionRequest):

    relevant_chunks = retrieve_relevant_chunks(
        request.question
    )

    if not relevant_chunks:
        return {
            "answer": "No relevant information found in PDF."
        }

    context = "\n".join(relevant_chunks)

    answer = generate_answer(
        request.question,
        context
    )

    return {
        "answer": answer
    }