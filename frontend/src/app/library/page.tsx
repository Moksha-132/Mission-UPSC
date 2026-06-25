"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, MoreVertical, Search, Upload, X, Settings } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { FileUpload } from "@/components/file-upload"
import { ApiKeyModal } from "@/components/api-key-modal"
import Link from "next/link"

export default function LibraryPage() {
  const [mode, setMode] = useState<"UPSC" | "APPSC">("APPSC");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [books, setBooks] = useState<any[]>([]);

  useEffect(() => {
    if (!localStorage.getItem("geminiApiKey")) {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/books");
        if (response.ok) {
          const data = await response.json();
          setBooks(data);
        }
      } catch (error) {
        console.error("Failed to fetch books", error);
      }
    };
    
    fetchBooks();
    // Refresh periodically if processing
    const interval = setInterval(fetchBooks, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Your Library</h1>
            <p className="text-slate-500 mt-1">Manage your books and generated study materials.</p>
            <div className="flex bg-slate-200/50 p-1.5 rounded-xl mt-6 w-64 border border-slate-200 shadow-inner">
              <button
                onClick={() => setMode("APPSC")}
                className={`flex-1 py-1.5 text-sm font-bold rounded-lg transition-all ${
                  mode === "APPSC" 
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                APPSC
              </button>
              <button
                onClick={() => setMode("UPSC")}
                className={`flex-1 py-1.5 text-sm font-bold rounded-lg transition-all ${
                  mode === "UPSC" 
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-100" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                UPSC
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search books..." 
                className="w-full h-10 pl-9 pr-4 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <Button variant="outline" className="shrink-0 gap-2" onClick={() => setIsApiKeyModalOpen(true)}>
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">API Settings</span>
            </Button>
            <Button className="shrink-0 gap-2" onClick={() => setIsUploadModalOpen(true)}>
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Upload Book</span>
            </Button>
          </div>
        </div>

        {mode === "APPSC" && (
          <div className="mb-10 bg-white border border-indigo-100 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="bg-indigo-50/50 border-b border-indigo-50 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-sm">
                   <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-lg text-slate-900">APPSC Group 1 – Detailed Syllabus Notes</h2>
                  <p className="text-xs font-medium text-slate-500">Structured reference for Prelims, Mains & Interview</p>
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Prelims – Paper I: General Studies</h3>
                  <ul className="list-disc pl-4 space-y-2 text-slate-600 text-[11px] font-medium leading-relaxed">
                    <li><strong className="text-slate-800">History & Culture:</strong> Indus Valley, Vedic Age, Mauryan/Gupta, Delhi Sultanate, Mughals, Freedom Struggle. <span className="text-indigo-600">AP specific:</span> Alluri Sitarama Raju, Potti Sriramulu, Kuchipudi, Kalamkari, Amaravati, Kakatiyas.</li>
                    <li><strong className="text-slate-800">Polity:</strong> Constitution, Fundamental Rights, Judiciary, Panchayati Raj.</li>
                    <li><strong className="text-slate-800">Economy:</strong> GDP, NITI Aayog, RBI, AP Economy, AP Reorganisation Act, Welfare Schemes.</li>
                    <li><strong className="text-slate-800">Geography/Science:</strong> Physical Geo, ISRO, Defence Tech, Climate Change.</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Prelims – Paper II: Aptitude</h3>
                  <p className="text-slate-600 text-[11px] font-medium leading-relaxed">Reasoning, Mental Ability, Data Interpretation, Arithmetic, Current Affairs, Science & Technology, AI, Blockchain, Cyber Security, Social Issues.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Mains – Paper I & II</h3>
                  <ul className="list-disc pl-4 space-y-2 text-slate-600 text-[11px] font-medium leading-relaxed">
                    <li><strong className="text-slate-800">Paper I (Essay):</strong> Social issues, governance, economy, technology, AP development.</li>
                    <li><strong className="text-slate-800">Paper II (History & Geo):</strong> Ancient, Medieval, Modern History, AP formation, AP temples, folk arts, rivers, population.</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Mains – Paper III & IV</h3>
                  <ul className="list-disc pl-4 space-y-2 text-slate-600 text-[11px] font-medium leading-relaxed">
                    <li><strong className="text-slate-800">Paper III (Polity & Ethics):</strong> Governance, RTI, Lokpal, CRDA, Cyber Law, Ethics, Integrity.</li>
                    <li><strong className="text-slate-800">Paper IV (Economy):</strong> Growth vs Development, Agriculture, WTO, AP Economy, Amaravati, Polavaram.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Mains – Paper V & Languages</h3>
                  <ul className="list-disc pl-4 space-y-2 text-slate-600 text-[11px] font-medium leading-relaxed">
                    <li><strong className="text-slate-800">Paper V (Science & Tech):</strong> ISRO, Biotechnology, AI, Machine Learning, Blockchain, Precision Agriculture.</li>
                    <li><strong className="text-slate-800">Papers VI & VII (Languages):</strong> English (Essay, Report, Precis) & Telugu (Translation, Grammar, Comprehension).</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors">
                  <h3 className="font-bold text-indigo-600 mb-3 border-b border-indigo-50 pb-2">Interview (Personality Test)</h3>
                  <p className="text-slate-600 text-[11px] font-medium leading-relaxed">Evaluates: Intellectual clarity, Communication skills, Leadership, Andhra Pradesh awareness, Ethical judgement, Integrity, Decision making.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <h3 className="text-lg font-bold text-slate-800 mb-4">{mode === "APPSC" ? "APPSC Study Materials" : "UPSC Study Materials"}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book, i) => (
            <Card key={i} className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800">
              <div className={`h-48 bg-gradient-to-br from-blue-500 to-indigo-600 w-full relative flex items-center justify-center p-6 text-center`}>
                <h3 className="text-white font-bold text-lg drop-shadow-md">{book.title}</h3>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md rounded-full p-1 cursor-pointer hover:bg-white/30 transition">
                  <MoreVertical className="h-4 w-4 text-white" />
                </div>
              </div>
              <CardContent className="p-4">
                <CardTitle className="text-base line-clamp-1" title={book.title}>{book.title}</CardTitle>
                <p className="text-sm text-slate-500 mt-1">{book.author || "Unknown"} • {book.total_pages || 0} pages</p>
                
                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-700 dark:text-slate-300">Processing Progress</span>
                    <span className="text-slate-500">{book.status === 'Ready' ? '100' : '50'}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full" 
                      style={{ width: `${book.status === 'Ready' ? 100 : 50}%` }}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between items-center">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                  book.status === 'Ready' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                }`}>
                  {book.status === 'Ready' ? 'Notes Ready' : 'Processing...'}
                </span>
                <Link href={`/book/${book.id}`}>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                    Open <BookOpen className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Upload Modal Overlay */}
      <ApiKeyModal isOpen={isApiKeyModalOpen} onClose={() => setIsApiKeyModalOpen(false)} />
      <AnimatePresence>
        {isUploadModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-lg overflow-hidden relative"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-xl font-bold">Upload New Book</h2>
                <button 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-8">
                <FileUpload />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
