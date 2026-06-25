from sqlalchemy import Column, String, Integer, ForeignKey, Text, DateTime, Float, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.models.base import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    books = relationship("Book", back_populates="owner")

class Book(Base):
    __tablename__ = "books"
    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String, index=True)
    author = Column(String)
    total_pages = Column(Integer)
    status = Column(String, default="Uploaded") # Uploaded, Processing, Ready, Failed
    file_path = Column(String)
    cover_image = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    owner_id = Column(String, ForeignKey("users.id"))
    
    owner = relationship("User", back_populates="books")
    chapters = relationship("Chapter", back_populates="book", cascade="all, delete-orphan")

class Chapter(Base):
    __tablename__ = "chapters"
    id = Column(String, primary_key=True, default=generate_uuid)
    book_id = Column(String, ForeignKey("books.id"))
    title = Column(String)
    chapter_number = Column(Integer)
    start_page = Column(Integer)
    end_page = Column(Integer)
    status = Column(String, default="Pending") # Pending, Processing, Ready
    
    book = relationship("Book", back_populates="chapters")
    chunks = relationship("Chunk", back_populates="chapter", cascade="all, delete-orphan")
    notes = relationship("Note", back_populates="chapter", cascade="all, delete-orphan")

class Chunk(Base):
    __tablename__ = "chunks"
    id = Column(String, primary_key=True, default=generate_uuid)
    chapter_id = Column(String, ForeignKey("chapters.id"))
    content = Column(Text)
    order_index = Column(Integer)
    
    chapter = relationship("Chapter", back_populates="chunks")

class Note(Base):
    __tablename__ = "notes"
    id = Column(String, primary_key=True, default=generate_uuid)
    chapter_id = Column(String, ForeignKey("chapters.id"))
    note_type = Column(String) # Full, Study, Revision
    content = Column(Text)
    
    chapter = relationship("Chapter", back_populates="notes")
