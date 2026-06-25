import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Mission UPSC API"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:postgres@localhost:5432/mission_upsc")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-key-for-development")
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "gemini") # Supported: gemini, openai, ollama, groq, openrouter
    API_KEY: str = os.getenv("API_KEY", "")

    class Config:
        env_file = ".env"

settings = Settings()
