"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  BookOpen, Play, Star, Sparkles, Book, CheckCircle2, 
  Search, Bookmark, Clock, Download, 
  MessageSquare, Users, FileText, Target, BarChart3, Bot, Moon, Upload
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-100 z-50 sticky top-0">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link className="flex items-center gap-3" href="/">
            <div className="bg-[#4F46E5] p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[22px] tracking-tight leading-none text-[#1e1b4b]">Mission UPSC</span>
              <span className="text-[11px] font-medium text-slate-500 mt-1 tracking-wide">Your Success, Our Mission</span>
            </div>
          </Link>
          
          {/* Nav Links */}
          <nav className="hidden lg:flex gap-7 items-center text-sm font-semibold text-slate-600">
            <Link href="#features" className="hover:text-[#4F46E5] transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-[#4F46E5] transition-colors">How It Works</Link>
            <Link href="#subjects" className="hover:text-[#4F46E5] transition-colors">Subjects</Link>
          </nav>
          
          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="text-slate-500 hover:text-slate-800 hidden sm:block">
              <Moon className="h-5 w-5" />
            </button>
            <Link href="/login">
              <Button variant="outline" className="rounded-xl border-slate-200 text-slate-700 hidden sm:inline-flex h-11 px-6 font-semibold">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white px-6 h-11 font-semibold">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-36 overflow-visible">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -z-10 w-full h-full pointer-events-none">
             <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] rounded-full bg-indigo-50/70 blur-3xl"></div>
             {/* Dotted curve decoration representing the line in the image */}
             <svg className="absolute right-[5%] top-[10%] w-[600px] h-[600px] text-indigo-200/50" viewBox="0 0 100 100" fill="none">
                <path d="M10,90 Q90,90 90,10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
             </svg>
          </div>

          <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
            
            {/* Hero Content (Left) */}
            <div className="flex flex-col items-start text-left z-10 pt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-[#4F46E5] text-xs font-bold mb-8">
                <Sparkles className="h-3.5 w-3.5" />
                AI Powered Learning Platform
              </div>
              
              <h1 className="text-[56px] lg:text-[72px] font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-6">
                Study Smarter.<br />
                Crack <span className="text-[#4F46E5]">UPSC.</span>
              </h1>
              
              <p className="text-lg lg:text-[19px] text-slate-600 mb-10 max-w-xl leading-[1.6]">
                Mission UPSC is an AI-powered study platform that transforms books into detailed notes, generates questions, tracks your progress and helps you crack your dream exam.
              </p>
              
              {/* Feature mini-grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 w-full max-w-xl">
                <div className="flex items-center gap-3">
                   <div className="bg-purple-100 p-2 rounded-lg text-purple-600 shrink-0"><Book className="w-4 h-4"/></div>
                   <span className="text-[11px] font-semibold text-slate-600 leading-tight">AI Generated<br/>Detailed Notes</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-green-100 p-2 rounded-lg text-green-600 shrink-0"><CheckCircle2 className="w-4 h-4"/></div>
                   <span className="text-[11px] font-semibold text-slate-600 leading-tight">Smart Quizzes &<br/>MCQs</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-orange-100 p-2 rounded-lg text-orange-500 shrink-0"><Target className="w-4 h-4"/></div>
                   <span className="text-[11px] font-semibold text-slate-600 leading-tight">Personalized<br/>Study Plan</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-blue-100 p-2 rounded-lg text-blue-500 shrink-0"><BarChart3 className="w-4 h-4"/></div>
                   <span className="text-[11px] font-semibold text-slate-600 leading-tight">Progress<br/>Tracking</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-5 mb-14 w-full sm:w-auto">
                <Link href="/register">
                  <Button className="w-full sm:w-auto h-14 px-8 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-base font-semibold shadow-xl shadow-indigo-200">
                    Start Your Journey Free <span className="ml-2 text-lg">→</span>
                  </Button>
                </Link>
                <Button variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-xl border-slate-200 text-slate-700 text-base font-semibold flex items-center gap-2 hover:bg-slate-50">
                  <Play className="w-4 h-4 fill-slate-700" /> Watch Demo
                </Button>
              </div>
            </div>

            {/* Hero Mockup (Right) */}
            <div className="relative w-full max-w-[850px] mx-auto lg:ml-auto z-10 mt-16 lg:mt-0 pt-4">
              
              {/* Main App Window */}
              <div className="relative bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden z-20">
                {/* Header */}
                <div className="h-14 border-b border-slate-100 flex items-center px-5 justify-between bg-white">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-5 h-5 text-[#4F46E5]" />
                    <span className="font-bold text-sm text-slate-800">Indian Polity</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-400">
                    <Search className="w-4 h-4" />
                    <Bookmark className="w-4 h-4" />
                    <Clock className="w-4 h-4" />
                    <Download className="w-4 h-4" />
                  </div>
                </div>
                
                {/* Body */}
                <div className="flex h-[500px]">
                  {/* Sidebar */}
                  <div className="w-[28%] border-r border-slate-100 p-5 bg-white">
                    <h3 className="text-[11px] font-bold text-slate-800 mb-5 pl-2">Chapters</h3>
                    <ul className="space-y-4 text-[11px] text-slate-600 font-medium">
                      <li className="pl-2">1. Historical Background</li>
                      <li className="pl-2">2. Making of Constitution</li>
                      <li className="pl-2">3. Salient Features</li>
                      <li className="bg-[#4F46E5] text-white p-2.5 rounded-lg -mx-0.5 shadow-sm">4. Fundamental Rights</li>
                      <li className="pl-2">5. Directive Principles</li>
                      <li className="pl-2">6. Fundamental Duties</li>
                      <li className="pl-2">7. Union Government</li>
                      <li className="pl-2">8. State Government</li>
                      <li className="pl-2">9. Local Government</li>
                    </ul>
                  </div>
                  
                  {/* Main Content */}
                  <div className="flex-1 p-8 overflow-hidden bg-white">
                    <div className="flex items-center gap-3 mb-8">
                      <h2 className="text-2xl font-bold text-slate-800">Fundamental Rights</h2>
                      <span className="bg-indigo-50 text-[#4F46E5] text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> AI Notes
                      </span>
                    </div>
                    
                    <h3 className="text-sm font-bold text-slate-800 mb-3">Introduction</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-8 pr-4">
                      Fundamental Rights are the basic rights guaranteed to every citizen of India. They are enshrined in Part III of the Constitution (Articles 12 to 35) and form the bedrock of our democracy.
                    </p>
                    
                    <div className="bg-[#FCF9EE] rounded-xl p-5 border border-[#FDE68A]/50 w-[95%]">
                      <h4 className="text-xs font-bold text-slate-800 mb-4">Key Points</h4>
                      <ul className="space-y-3 text-[11px] text-slate-700 font-medium">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Ensure individual liberty and equality
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Protect citizens from arbitrary state action
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Justiciable in nature
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Supreme Court is the guardian of these rights
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  {/* AI Tutor Panel */}
                  <div className="w-[30%] bg-white flex flex-col shadow-[-15px_0_30px_-15px_rgba(0,0,0,0.05)] relative z-10 m-4 rounded-xl border border-slate-100 overflow-hidden">
                    <div className="p-4 border-b border-slate-50 flex items-center gap-2">
                      <div className="bg-indigo-100 p-1.5 rounded-full"><Bot className="w-3.5 h-3.5 text-[#4F46E5]"/></div>
                      <span className="text-xs font-bold text-[#4F46E5]">Ask AI Tutor</span>
                    </div>
                    <div className="flex-1 p-4 space-y-5 overflow-hidden bg-[#FAFAFC]">
                      <div className="bg-[#4F46E5]/10 text-[#312E81] text-[11px] font-medium p-3 rounded-xl rounded-tr-sm self-end ml-4 shadow-sm">
                        What are the types of Fundamental Rights?
                      </div>
                      <div className="bg-white text-slate-700 text-[10px] p-4 rounded-xl rounded-tl-sm mr-2 shadow-sm border border-slate-100 leading-relaxed">
                        <p className="font-medium mb-2">Fundamental Rights are mainly divided into 6 types:</p>
                        <ol className="list-decimal pl-4 space-y-1.5">
                          <li>Right to Equality</li>
                          <li>Right to Freedom</li>
                          <li>Right against Exploitation</li>
                          <li>Right to Freedom of Religion</li>
                          <li>Cultural and Educational Rights</li>
                          <li>Right to Constitutional Remedies</li>
                        </ol>
                      </div>
                    </div>
                    <div className="p-3 border-t border-slate-50 bg-white">
                      <div className="bg-[#FAFAFC] border border-slate-200 rounded-lg flex items-center p-1.5">
                        <input type="text" placeholder="Ask anything..." className="bg-transparent text-[11px] flex-1 outline-none px-2 text-slate-600" />
                        <div className="bg-[#4F46E5] p-2 rounded-md"><Play className="w-2.5 h-2.5 text-white fill-white"/></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Cards (Overlap Bottom) */}
              <div className="absolute -bottom-8 left-6 right-6 flex justify-between gap-4 z-30">
                <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-50 flex items-center gap-3 w-[23%] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#F3E8FF] p-2.5 rounded-xl text-[#9333EA]"><Book className="w-5 h-5"/></div>
                  <div>
                    <div className="font-bold text-[15px] text-slate-900 leading-tight">500+</div>
                    <div className="text-[9px] text-slate-500 font-medium">Books Available</div>
                  </div>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-50 flex items-center gap-3 w-[23%] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#DCFCE7] p-2.5 rounded-xl text-[#16A34A]"><FileText className="w-5 h-5"/></div>
                  <div>
                    <div className="font-bold text-[15px] text-slate-900 leading-tight">50,000+</div>
                    <div className="text-[9px] text-slate-500 font-medium">Notes Generated</div>
                  </div>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-50 flex items-center gap-3 w-[23%] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#FFEDD5] p-2.5 rounded-xl text-[#EA580C]"><Target className="w-5 h-5"/></div>
                  <div>
                    <div className="font-bold text-[15px] text-slate-900 leading-tight">1M+</div>
                    <div className="text-[9px] text-slate-500 font-medium">Questions Solved</div>
                  </div>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-50 flex items-center gap-3 w-[23%] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#DBEAFE] p-2.5 rounded-xl text-[#2563EB]"><Users className="w-5 h-5"/></div>
                  <div>
                    <div className="font-bold text-[15px] text-slate-900 leading-tight">10,000+</div>
                    <div className="text-[9px] text-slate-500 font-medium">Happy Aspirants</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white mt-16">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-[#4F46E5] font-bold tracking-widest uppercase text-xs mb-4">POWERFUL FEATURES</h2>
              <h3 className="text-4xl md:text-[42px] font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Everything You Need to <span className="text-[#4F46E5]">Succeed</span>
              </h3>
              <p className="text-[17px] text-slate-500 leading-relaxed">
                Mission UPSC provides all the tools and resources you need in one place to make your preparation smarter, faster and more effective.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#F3E8FF] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Book className="w-6 h-6 text-[#9333EA]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">AI Generated Notes</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Upload any book and get detailed, chapter-wise notes generated by AI.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#DCFCE7] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-[#16A34A]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">Smart Quizzes</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Generate MCQs, PYQs, and topic-wise tests to practice effectively.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#FFEDD5] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-[#EA580C]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">Personalized Study Plan</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Get a custom study plan based on your syllabus, strengths and weaknesses.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#FFE4E6] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6 text-[#E11D48]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">Progress Tracking</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Track your study progress, test performance and improve every day.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#DBEAFE] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Download className="w-6 h-6 text-[#2563EB]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">Download & Offline</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Download notes as PDF and study anytime, anywhere.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow lg:col-span-2">
                <div className="bg-[#F3E8FF] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Bot className="w-6 h-6 text-[#9333EA]" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">AI Tutor</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  Get instant answers to your doubts from your personal AI tutor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-slate-50 border-t border-slate-100">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-[#4F46E5] font-bold tracking-widest uppercase text-xs mb-4">SIMPLIFIED PROCESS</h2>
              <h3 className="text-4xl md:text-[42px] font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                How <span className="text-[#4F46E5]">Mission UPSC</span> Works
              </h3>
              <p className="text-[17px] text-slate-500 leading-relaxed">
                Transform any standard textbook or study material into a highly interactive AI-powered learning experience in just three simple steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-indigo-100 -z-10"></div>
              
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-indigo-50 shadow-xl flex items-center justify-center mb-6">
                  <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-[#4F46E5]" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">1. Upload Material</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium px-4">
                  Upload your PDFs, standard textbooks, or class notes directly into your personalized digital library.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-indigo-50 shadow-xl flex items-center justify-center mb-6">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-purple-600" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">2. AI Processing</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium px-4">
                  Our advanced AI engine analyzes the content, extracts key points, and structures it chapter by chapter.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-indigo-50 shadow-xl flex items-center justify-center mb-6">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">3. Learn & Interact</h4>
                <p className="text-slate-500 leading-relaxed text-sm font-medium px-4">
                  Read organized notes, take auto-generated quizzes, and chat with your AI Tutor to clear doubts instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subjects Section */}
        <section id="subjects" className="py-24 bg-white">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-[#4F46E5] font-bold tracking-widest uppercase text-xs mb-4">COMPREHENSIVE COVERAGE</h2>
                <h3 className="text-4xl md:text-[42px] font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                  Master Every <span className="text-[#4F46E5]">Subject</span>
                </h3>
                <p className="text-[17px] text-slate-500 leading-relaxed">
                  Whether you are preparing for UPSC Civil Services or APPSC Group 1, our platform is optimized for all core subjects in the syllabus.
                </p>
              </div>
              <Link href="/register">
                <Button className="h-12 px-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shrink-0">
                  View Full Syllabus
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {/* Subject Cards */}
              {[
                { name: "Indian Polity", icon: <BookOpen className="w-6 h-6 text-blue-600" />, bg: "bg-blue-50" },
                { name: "History & Culture", icon: <FileText className="w-6 h-6 text-orange-600" />, bg: "bg-orange-50" },
                { name: "Geography", icon: <Search className="w-6 h-6 text-green-600" />, bg: "bg-green-50" },
                { name: "Economy", icon: <BarChart3 className="w-6 h-6 text-purple-600" />, bg: "bg-purple-50" },
                { name: "Science & Tech", icon: <Target className="w-6 h-6 text-teal-600" />, bg: "bg-teal-50" },
                { name: "Aptitude", icon: <CheckCircle2 className="w-6 h-6 text-rose-600" />, bg: "bg-rose-50" },
              ].map((subject, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center hover:border-[#4F46E5] hover:shadow-[0_10px_30px_-15px_rgba(79,70,229,0.3)] transition-all cursor-pointer group">
                  <div className={`${subject.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    {subject.icon}
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{subject.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-100 mt-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <Link className="flex items-center gap-2 mb-4" href="/">
                <div className="bg-[#4F46E5] p-2 rounded-lg">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl tracking-tight leading-none text-[#1e1b4b]">Mission UPSC</span>
                </div>
              </Link>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
                Your personal AI teacher for the Civil Services Examination. Learn smarter, not harder.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-5">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li><Link href="/library" className="hover:text-[#4F46E5] transition-colors">Library</Link></li>
                <li><Link href="#features" className="hover:text-[#4F46E5] transition-colors">Features</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-5">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li><Link href="#" className="hover:text-[#4F46E5] transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-[#4F46E5] transition-colors">Community</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-5">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li><Link href="#" className="hover:text-[#4F46E5] transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-[#4F46E5] transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500 font-medium">
              © {new Date().getFullYear()} Mission UPSC. All rights reserved.
            </p>
            <p className="text-sm font-medium text-slate-700 bg-white shadow-sm border border-slate-100 px-5 py-2.5 rounded-full flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4F46E5]" />
              Developed by <span className="font-extrabold text-[#4F46E5]">Lakshmi Moksha Boya</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
