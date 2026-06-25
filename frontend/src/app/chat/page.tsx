import { Button } from "@/components/ui/button"
import { Send, Bot, User, BookOpen } from "lucide-react"

export default function AIChatPage() {
  const chatHistory = [
    {
      role: "user",
      content: "Explain Fundamental Rights according to Laxmikanth.",
    },
    {
      role: "assistant",
      content: "Fundamental Rights are enshrined in Part III of the Constitution from Articles 12 to 35. The framers of the Constitution derived inspiration from the Constitution of USA (i.e., Bill of Rights). \n\nThe Constitution provides for six Fundamental Rights:\n1. Right to equality (Articles 14–18)\n2. Right to freedom (Articles 19–22)\n3. Right against exploitation (Articles 23–24)\n4. Right to freedom of religion (Articles 25–28)\n5. Cultural and educational rights (Articles 29–30)\n6. Right to constitutional remedies (Article 32)\n\nOriginally, the Constitution also included a seventh fundamental right, the right to property (Article 31), but it was deleted by the 44th Amendment Act of 1978.",
      source: {
        book: "Indian Polity",
        chapter: "Chapter 7: Fundamental Rights",
        page: "76"
      }
    }
  ]

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 flex-col max-w-4xl mx-auto w-full border-x border-slate-200 dark:border-slate-800">
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 bg-white dark:bg-slate-900 justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg">
            <Bot className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Mission UPSC AI</h1>
            <p className="text-xs text-slate-500">Your personal civil services tutor</p>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {chatHistory.map((msg, i) => (
          <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            )}
            
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-sm' 
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-tl-sm shadow-sm'
            }`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {msg.content}
              </div>
              
              {msg.source && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <BookOpen className="h-3 w-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-700 dark:text-slate-300">Source: {msg.source.book}</p>
                      <p>{msg.source.chapter} • Page {msg.source.page}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-slate-600 dark:text-slate-400" />
              </div>
            )}
          </div>
        ))}
      </main>

      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Ask about any topic from your library..." 
            className="w-full h-12 pl-4 pr-12 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm"
          />
          <Button size="icon" className="absolute right-1.5 top-1.5 h-9 w-9 rounded-full bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">
          AI answers strictly from your uploaded books to prevent hallucinations.
        </p>
      </div>
    </div>
  )
}
