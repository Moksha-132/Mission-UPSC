import requests
from abc import ABC, abstractmethod
from app.core.config import settings
import asyncio

class AIProvider(ABC):
    @abstractmethod
    async def generate_notes(self, chunk: str, api_key: str = None) -> str:
        pass

    @abstractmethod
    async def chat(self, query: str, context: str, api_key: str = None) -> str:
        pass

class GeminiProvider(AIProvider):
    async def generate_notes(self, chunk: str, api_key: str = None) -> str:
        key_to_use = api_key or settings.API_KEY
        if not key_to_use:
            return "Error: No Gemini API Key provided."
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key={key_to_use}"
        
        prompt = f"""
        You are an expert AI teacher for Civil Services Examination (UPSC).
        Your task is to convert the following textbook text into detailed, structured study notes.
        CRITICAL RULES:
        1. Preserve ALL headings, subheadings, dates, articles, definitions, and facts.
        2. DO NOT aggressively summarize. If the concept is detailed, your notes must be detailed.
        3. Use bullet points, bold text for keywords, and clear structures.
        4. Focus on exam relevance but do not omit educational content.
        
        Text to process:
        {chunk}
        """
        
        payload = {
            "contents": [{"parts":[{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.2
            }
        }
        
        loop = asyncio.get_event_loop()
        try:
            # Run blocking request in executor
            response = await loop.run_in_executor(None, lambda: requests.post(url, json=payload))
            if response.status_code == 200:
                data = response.json()
                return data['candidates'][0]['content']['parts'][0]['text']
            else:
                print(f"Gemini API Error: {response.text}")
                return f"Error generating notes for chunk. (Status {response.status_code})"
        except Exception as e:
            print(f"Exception calling Gemini: {e}")
            return f"Exception occurred: {str(e)}"

    async def chat(self, query: str, context: str, api_key: str = None) -> str:
        key_to_use = api_key or settings.API_KEY
        if not key_to_use:
            return "Error: No Gemini API Key provided. Please set it in Settings."
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key={key_to_use}"
        
        prompt = f"""
        You are a helpful, expert AI tutor for the UPSC (Civil Services Examination).
        Use the provided context to answer the user's question accurately.
        If the answer is not in the context, use your general knowledge, but prioritize the context.
        
        Context from the book:
        {context}
        
        User's question:
        {query}
        """
        
        payload = {
            "contents": [{"parts":[{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.4
            }
        }
        
        loop = asyncio.get_event_loop()
        try:
            response = await loop.run_in_executor(None, lambda: requests.post(url, json=payload))
            if response.status_code == 200:
                data = response.json()
                return data['candidates'][0]['content']['parts'][0]['text']
            else:
                print(f"Gemini API Error: {response.text}")
                return "I'm having trouble connecting to my brain right now. Please try again."
        except Exception as e:
            print(f"Exception calling Gemini: {e}")
            return "An error occurred while trying to answer your question."

def get_ai_provider() -> AIProvider:
    if settings.AI_PROVIDER == "gemini":
        return GeminiProvider()
    return GeminiProvider()
