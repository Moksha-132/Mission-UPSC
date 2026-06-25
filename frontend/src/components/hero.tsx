"use client";

import { Button } from "@/components/ui/button"
import { FileText, BrainCircuit } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export function Hero() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-600/10 blur-3xl rounded-full pointer-events-none -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 mb-8 shadow-sm"
      >
        <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
        Mission UPSC 2.0 is Live
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter max-w-5xl mx-auto leading-[1.1]"
      >
        Your Personal AI Teacher for <br className="hidden sm:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
          Civil Services
        </span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto max-w-[700px] text-slate-600 md:text-xl dark:text-slate-400 mt-8 leading-relaxed font-medium"
      >
        Upload any textbook. We automatically generate detailed, chapter-wise study notes, preserving every important concept without aggressive summarization.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
      >
        <Link href="/library" className="w-full sm:w-auto">
          <Button size="lg" className="w-full text-base px-8 h-14 rounded-full shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:-translate-y-1">
            <FileText className="mr-2 h-5 w-5" />
            Upload a Book
          </Button>
        </Link>
        <Link href="/chat" className="w-full sm:w-auto">
          <Button variant="outline" size="lg" className="w-full text-base px-8 h-14 rounded-full border-2 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:-translate-y-1">
            <BrainCircuit className="mr-2 h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Try AI Tutor
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
