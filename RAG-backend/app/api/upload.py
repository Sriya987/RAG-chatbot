from typing import List
from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from app.utils.pdf_loader import load_pdf
from app.utils.splitter import split_text
from app.rag.vectorstore import get_vectorstore

router = APIRouter(prefix="/upload")


@router.post("/")
async def upload_files(
    user_id: str = Form(...),
    files: List[UploadFile] = File(...)
):
    if not files:
        raise HTTPException(status_code=400, detail="No files uploaded")

    vectorstore = get_vectorstore()
    total_chunks = 0

    for file in files:
        if not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type: {file.filename}"
            )

        # 1️⃣ Load PDF text
        text = load_pdf(file.file)

        if not text.strip():
            continue

        # 2️⃣ Split into chunks
        chunks = split_text(text)

        if not chunks:
            continue

        # 3️⃣ Store in vector DB with user_id metadata
        vectorstore.add_texts(
            texts=chunks,
            metadatas=[{"user_id": user_id, "source": file.filename}]
            * len(chunks),
        )

        total_chunks += len(chunks)

    return {
        "status": "stored",
        "user_id": user_id,
        "files_uploaded": len(files),
        "total_chunks": total_chunks,
    }
