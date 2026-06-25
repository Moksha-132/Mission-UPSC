"use client";

import { BookOpen, Users, FileText, Settings, LogOut, Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col hidden md:flex">
        <Link className="flex items-center gap-2 mb-10" href="/">
          <div className="bg-[#4F46E5] p-1.5 rounded-lg">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-900">Admin Panel</span>
        </Link>
        
        <nav className="flex-1 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 bg-indigo-50 text-[#4F46E5] px-4 py-3 rounded-xl font-semibold text-sm">
            <Activity className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="#" className="flex items-center gap-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-4 py-3 rounded-xl font-medium text-sm transition-colors">
            <Users className="w-5 h-5 text-slate-400" /> Manage Users
          </Link>
          <Link href="#" className="flex items-center gap-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-4 py-3 rounded-xl font-medium text-sm transition-colors">
            <FileText className="w-5 h-5 text-slate-400" /> Content & Books
          </Link>
          <Link href="#" className="flex items-center gap-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-4 py-3 rounded-xl font-medium text-sm transition-colors">
            <Settings className="w-5 h-5 text-slate-400" /> System Settings
          </Link>
        </nav>
        
        <Link href="/login">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 mt-auto">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </Link>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
             <h1 className="text-3xl font-bold text-slate-900">Overview</h1>
             <p className="text-slate-500 mt-1">Welcome back, Super Admin.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#4F46E5] rounded-full flex items-center justify-center text-white font-bold shadow-md cursor-pointer hover:bg-[#4338CA] transition-colors">
              AD
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-sm font-medium text-slate-500 mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-slate-900">12,450</p>
            <p className="text-xs text-green-600 mt-2 font-semibold flex items-center gap-1">↑ 12% from last month</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-sm font-medium text-slate-500 mb-2">Books Processed</h3>
            <p className="text-3xl font-bold text-slate-900">842</p>
            <p className="text-xs text-green-600 mt-2 font-semibold flex items-center gap-1">↑ 5% from last month</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-sm font-medium text-slate-500 mb-2">AI Queries Answered</h3>
            <p className="text-3xl font-bold text-slate-900">1.2M</p>
            <p className="text-xs text-green-600 mt-2 font-semibold flex items-center gap-1">↑ 24% from last month</p>
          </div>
        </div>
        
        <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Activity</h2>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm min-h-[400px] flex flex-col items-center justify-center text-center">
           <Activity className="w-12 h-12 text-slate-200 mb-4" />
           <h3 className="text-lg font-bold text-slate-900 mb-2">Analytics Chart Placeholder</h3>
           <p className="text-slate-500 max-w-sm">
             Connect your backend metrics endpoint to visualize daily active users, token usage, and upload frequency here.
           </p>
        </div>
      </main>
    </div>
  );
}
