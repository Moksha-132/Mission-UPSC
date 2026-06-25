from app.db.session import AsyncSessionLocal
from app.models.book import Book, Chapter, Chunk, Note
from app.services.pdf_processor import PDFProcessor
from app.services.ai_provider import get_ai_provider
from sqlalchemy.future import select
import asyncio

async def process_book_pipeline(book_id: str, file_path: str, api_key: str = None):
    async with AsyncSessionLocal() as session:
        try:
            # 1. Update book status to Processing
            result = await session.execute(select(Book).where(Book.id == book_id))
            book = result.scalar_one_or_none()
            if not book:
                print(f"Book {book_id} not found")
                return

            # 2. Extract text and chunk
            processor = PDFProcessor(file_path)
            book.total_pages = processor.get_page_count()
            await session.commit()
            
            text = processor.extract_text()
            chunks = processor.chunk_intelligently(text)
            
            # 3. Create dummy chapter for now (in full app, detect TOC)
            chapter = Chapter(
                book_id=book.id,
                title="Full Book Notes",
                chapter_number=1,
                start_page=1,
                end_page=book.total_pages,
                status="Processing"
            )
            session.add(chapter)
            await session.commit()
            await session.refresh(chapter)

            ai = get_ai_provider()
            
            # 4. Generate notes chunk by chunk
            full_notes_content = ""
            for i, chunk_text in enumerate(chunks):
                # Save chunk
                chunk_obj = Chunk(
                    chapter_id=chapter.id,
                    content=chunk_text,
                    order_index=i
                )
                session.add(chunk_obj)
                
                # Call AI
                generated_note = await ai.generate_notes(chunk_text, api_key)
                full_notes_content += generated_note + "\n\n"
                
                # Commit progress periodically
                await session.commit()
                
            # 5. Save generated notes
            note = Note(
                chapter_id=chapter.id,
                note_type="Full",
                content=full_notes_content
            )
            session.add(note)
            
            # 6. Finalize statuses
            chapter.status = "Ready"
            book.status = "Ready"
            await session.commit()
            print(f"Successfully processed book {book.title}")
            
        except Exception as e:
            print(f"Error processing book {book_id}: {str(e)}")
            result = await session.execute(select(Book).where(Book.id == book_id))
            book = result.scalar_one_or_none()
            if book:
                book.status = "Failed"
                await session.commit()
