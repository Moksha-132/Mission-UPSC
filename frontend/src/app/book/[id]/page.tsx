"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Menu, Settings, Bookmark, MessageSquare, BookOpen, Loader2, X, Send } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ApiKeyModal } from "@/components/api-key-modal";

export default function BookReaderPage() {
  const params = useParams();
  const bookId = params?.id as string;
  
  const [book, setBook] = useState<any>(null);
  const [chapters, setChapters] = useState<any[]>([]);
  const [activeChapter, setActiveChapter] = useState<any>(null);
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [notesLoading, setNotesLoading] = useState(false);

  // Chat states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bookId) return;
    
    const fetchBookData = async () => {
      try {
        const [bookRes, chaptersRes] = await Promise.all([
          fetch(`http://localhost:8000/api/books/${bookId}`),
          fetch(`http://localhost:8000/api/books/${bookId}/chapters`)
        ]);
        
        if (bookRes.ok) {
          setBook(await bookRes.json());
        }
        
        if (chaptersRes.ok) {
          const chaps = await chaptersRes.json();
          setChapters(chaps);
          if (chaps.length > 0) {
            setActiveChapter(chaps[0]);
          }
        }
      } catch (error) {
        console.error("Failed to fetch book data", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBookData();
  }, [bookId]);

  useEffect(() => {
    if (!activeChapter) return;
    
    const fetchNotes = async () => {
      setNotesLoading(true);
      try {
        const res = await fetch(`http://localhost:8000/api/chapters/${activeChapter.id}/notes`);
        if (res.ok) {
          setNotes(await res.json());
        }
      } catch (error) {
        console.error("Failed to fetch notes", error);
      } finally {
        setNotesLoading(false);
      }
    };
    
    fetchNotes();
  }, [activeChapter]);

  useEffect(() => {
    if (!localStorage.getItem("geminiApiKey")) {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  // Scroll to bottom of chat when new messages are added
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatOpen]);

  const currentNotes = notes.length > 0 ? notes[0].content : "No notes generated for this chapter yet. The AI might still be processing this book.";

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setChatLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-API-Key": localStorage.getItem("geminiApiKey") || ""
        },
        body: JSON.stringify({
          query: userMsg,
          context: currentNotes
        })
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'ai', content: "Sorry, I couldn't process your request right now." }]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setChatMessages(prev => [...prev, { role: 'ai', content: "Sorry, I encountered an error connecting to the server." }]);
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-white dark:bg-slate-950 gap-4">
        <h2 className="text-2xl font-bold">Book not found</h2>
        <Link href="/library">
          <Button>Return to Library</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950 overflow-hidden relative">
      {/* Sidebar */}
      <aside className="w-80 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col hidden md:flex shrink-0">
        <div className="h-14 border-b border-slate-200 dark:border-slate-800 flex items-center px-4 justify-between">
          <Link href="/library" className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Library
          </Link>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsApiKeyModalOpen(true)}>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-bold text-lg leading-tight line-clamp-2" title={book.title}>{book.title}</h2>
          <p className="text-sm text-slate-500 mt-1">{book.author || "Unknown"}</p>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          <div className="px-3 pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Contents
          </div>
          {chapters.length === 0 ? (
            <div className="px-4 py-3 text-sm text-slate-500 italic">No chapters found.</div>
          ) : (
            chapters.map((chapter) => (
              <div 
                key={chapter.id} 
                onClick={() => setActiveChapter(chapter)}
                className={`px-4 py-3 cursor-pointer text-sm transition-colors ${
                  activeChapter?.id === chapter.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium border-l-2 border-blue-600' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 border-l-2 border-transparent'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="line-clamp-2">{chapter.title || `Chapter ${chapter.chapter_number}`}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300 relative">
        <header className="h-14 border-b border-slate-200 dark:border-slate-800 flex items-center px-4 justify-between bg-white dark:bg-slate-950 shrink-0">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="md:hidden mr-2">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <BookOpen className="h-4 w-4" />
              <span>Study Notes Mode</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Bookmark className="h-4 w-4 mr-2" />
              Bookmark
            </Button>
            <Button 
              size="sm" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
              onClick={() => setIsChatOpen(!isChatOpen)}
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Ask AI
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {notesLoading ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
              {activeChapter ? (
                <>
                  <div className="mb-10 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{activeChapter.title || `Chapter ${activeChapter.chapter_number}`}</h1>
                    <p className="text-slate-500 text-lg">Pages {activeChapter.start_page} - {activeChapter.end_page}</p>
                  </div>

                  <div className="prose prose-slate dark:prose-invert prose-lg md:prose-xl max-w-none">
                    {notes.length > 0 ? (
                      <ReactMarkdown>{currentNotes}</ReactMarkdown>
                    ) : (
                      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-8 text-center text-slate-500">
                        {currentNotes}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">
                  Select a chapter to view notes.
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* AI Chat Sidebar Overlay */}
      <ApiKeyModal isOpen={isApiKeyModalOpen} onClose={() => setIsApiKeyModalOpen(false)} />
      {isChatOpen && (
        <div className="w-96 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl flex flex-col z-10 shrink-0">
          <div className="h-14 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 bg-slate-50 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-md">
                <MessageSquare className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-sm">AI Tutor</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.length === 0 ? (
              <div className="text-center text-sm text-slate-500 mt-10 space-y-3">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p>Ask me anything about this chapter!</p>
                <div className="flex flex-col gap-2 mt-4 px-4">
                  <Button variant="outline" size="sm" onClick={() => setChatInput("Summarize this chapter's key points.")} className="text-xs justify-start h-auto py-2 whitespace-normal text-left">Summarize this chapter's key points.</Button>
                  <Button variant="outline" size="sm" onClick={() => setChatInput("Explain the most difficult concept here simply.")} className="text-xs justify-start h-auto py-2 whitespace-normal text-left">Explain the most difficult concept here simply.</Button>
                </div>
              </div>
            ) : (
              chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-sm' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                    }`}
                  >
                    {msg.role === 'ai' ? (
                       <div className="prose prose-sm dark:prose-invert prose-p:leading-snug prose-p:my-1 prose-ul:my-1 max-w-none">
                         <ReactMarkdown>{msg.content}</ReactMarkdown>
                       </div>
                    ) : (
                      <p>{msg.content}</p>
                    )}
                  </div>
                </div>
              ))
            )}
            
            {chatLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
                  <span className="text-xs text-slate-500">AI is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
            <form onSubmit={handleChatSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about the notes..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={chatLoading || !activeChapter}
                className="flex-1 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!chatInput.trim() || chatLoading || !activeChapter}
                className="rounded-full bg-indigo-600 hover:bg-indigo-700 shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
