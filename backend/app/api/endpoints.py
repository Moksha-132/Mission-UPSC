from fastapi import APIRouter, Depends, UploadFile, File, BackgroundTasks, HTTPException, Header
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.models.book import Book, Chapter, Note
from app.services.orchestrator import process_book_pipeline
from app.services.ai_provider import get_ai_provider

class ChatRequest(BaseModel):
    query: str
    context: str
import shutil
import os
import uuid

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

async def process_book_background(book_id: str, file_path: str, api_key: str = None):
    await process_book_pipeline(book_id, file_path, api_key)

@router.get("/health")
def health_check():
    return {"status": "ok"}

@router.post("/books/upload")
async def upload_book(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    x_api_key: str = Header(None)
):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
    file_id = str(uuid.uuid4())
    file_ext = os.path.splitext(file.filename)[1]
    safe_filename = f"{file_id}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, safe_filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # In a real app, extract page count using PyMuPDF here
    # For now, default to 0
    new_book = Book(
        id=file_id,
        title=file.filename.replace('.pdf', ''),
        author="Unknown",
        total_pages=0,
        status="Processing",
        file_path=file_path
    )
    
    db.add(new_book)
    await db.commit()
    await db.refresh(new_book)
    
    # Start background processing
    background_tasks.add_task(process_book_background, new_book.id, file_path, x_api_key)
    
    return {"message": "Book uploaded successfully", "book_id": new_book.id, "status": new_book.status}

@router.get("/books")
async def get_books(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Book))
    books = result.scalars().all()
    return books

@router.get("/books/{book_id}")
async def get_book(book_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Book).where(Book.id == book_id))
    book = result.scalar_one_or_none()
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    return book

@router.get("/books/{book_id}/chapters")
async def get_book_chapters(book_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Chapter).where(Chapter.book_id == book_id).order_by(Chapter.chapter_number))
    chapters = result.scalars().all()
    return chapters

@router.get("/chapters/{chapter_id}/notes")
async def get_chapter_notes(chapter_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Note).where(Note.chapter_id == chapter_id))
    notes = result.scalars().all()
    return notes

@router.post("/chat")
async def chat_with_ai(request: ChatRequest, x_api_key: str = Header(None)):
    ai = get_ai_provider()
    response = await ai.chat(request.query, request.context, x_api_key)
    return {"reply": response}
