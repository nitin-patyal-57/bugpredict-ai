"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, CheckCircle2, AlertTriangle, Code2, Play, Terminal } from "lucide-react";

export default function DemoPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  // Simulate the AI taking 2.5 seconds to analyze the code
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F8F8FF] font-sans selection:bg-violet-500/30 pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <Link href="/" className="inline-flex items-center text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              Live PR Analysis 
              <span className="px-3 py-1 bg-violet-600/20 text-violet-400 text-xs rounded-full uppercase tracking-widest border border-violet-500/30">Demo Mode</span>
            </h1>
            <p className="text-[#9CA3AF] mt-2">Simulating a GitHub webhook payload sent to Gemini 1.5 Pro.</p>
          </div>
          <button 
            onClick={() => setIsAnalyzing(true)}
            className="flex items-center justify-center gap-2 bg-[#111118] border border-[#1E1E2E] hover:bg-[#1A1A24] px-4 py-2 rounded-lg text-sm transition"
          >
            <Play className="w-4 h-4" /> Re-run Scan
          </button>
        </div>

        {/* Main Split Screen */}
        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* LEFT: Code Diff Panel */}
          <div className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#1A1A24] border-b border-[#1E1E2E] px-4 py-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#9CA3AF]" />
              <span className="text-sm font-mono text-[#9CA3AF]">api/users/route.ts</span>
            </div>
            <div className="p-4 font-mono text-sm overflow-x-auto">
              <div className="text-[#9CA3AF] mb-4">@@ -15,8 +15,7 @@ export async function POST(req) {'{'}</div>
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF]">  const data = await req.json();</div>
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF]">  const userId = data.id;</div>
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF]">  </div>
              
              {/* Red (Deleted/Vulnerable) lines */}
              <div className="bg-red-500/10 text-red-300 border-l-2 border-red-500 pl-4 py-1 flex group relative">
                <span className="w-6 shrink-0 inline-block text-red-500/50 select-none">-</span>
                <span>  // Fetch user from DB</span>
              </div>
              <div className="bg-red-500/10 text-red-300 border-l-2 border-red-500 pl-4 py-1 flex relative">
                <span className="w-6 shrink-0 inline-block text-red-500/50 select-none">-</span>
                <span className="whitespace-pre-wrap">  const query = "SELECT * FROM users WHERE id = " + userId;</span>
                {!isAnalyzing && (
                  <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute right-4 top-1/2 -translate-y-1/2">
                    <ShieldAlert className="w-5 h-5 text-red-500" />
                  </motion.div>
                )}
              </div>
              <div className="bg-red-500/10 text-red-300 border-l-2 border-red-500 pl-4 py-1 flex">
                <span className="w-6 shrink-0 inline-block text-red-500/50 select-none">-</span>
                <span>  const user = await db.execute(query);</span>
              </div>

              {/* Green (Added) lines */}
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF] mt-4">  </div>
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF]">  return Response.json(user);</div>
              <div className="pl-4 border-l-2 border-transparent text-[#9CA3AF]">{'}'}</div>
            </div>
          </div>

          {/* RIGHT: AI Analysis Panel */}
          <div className="bg-[#0A0A0F] border border-violet-500/30 shadow-[0_0_40px_-10px_rgba(124,58,237,0.15)] rounded-2xl overflow-hidden flex flex-col relative min-h-[400px]">
            
            {isAnalyzing ? (
              // Loading State
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center relative z-10">
                <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mb-6" />
                <h3 className="text-xl font-bold mb-2">Gemini is analyzing...</h3>
                <p className="text-[#9CA3AF]">Scanning abstract syntax tree and checking for security vulnerabilities.</p>
              </div>
            ) : (
              // Results State
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
                className="flex-1 flex flex-col relative z-10 h-full"
              >
                <div className="p-6 border-b border-[#1E1E2E] bg-[#111118]">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold mb-1">Critical Risk Detected</h2>
                      <p className="text-sm text-[#9CA3AF]">Analysis completed in 2.1s</p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-red-500/10 border-2 border-red-500 flex items-center justify-center text-2xl font-black text-red-500">
                      94
                    </div>
                  </div>
                  <p className="text-[#F8F8FF] leading-relaxed">
                    This pull request contains a severe <strong className="text-red-400">SQL Injection (SQLi)</strong> vulnerability. User input is being directly concatenated into a raw database query without sanitization.
                  </p>
                </div>

                <div className="p-6 flex-1 flex flex-col bg-[#0A0A0F]">
                  <h3 className="text-sm font-bold text-[#9CA3AF] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Code2 className="w-4 h-4" /> AI Suggested Fix
                  </h3>
                  
                  <div className="bg-[#1A1A24] border border-[#1E1E2E] rounded-xl p-4 font-mono text-sm mb-6 overflow-x-auto">
                    <div className="text-emerald-400 mb-2">// Use parameterized queries to prevent SQL injection</div>
                    <div className="text-white whitespace-nowrap">const query = "SELECT * FROM users WHERE id = <span className="text-emerald-400">$1</span>";</div>
                    <div className="text-white whitespace-nowrap">const user = await db.execute(query, <span className="text-emerald-400">[userId]</span>);</div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    <button className="flex-1 bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg font-bold transition flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Auto-Apply Fix
                    </button>
                    <button className="px-6 py-3 border border-[#1E1E2E] hover:bg-[#1A1A24] text-white rounded-lg font-medium transition flex items-center justify-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-500" /> Block PR
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Subtle background glow */}
            <div className={`absolute bottom-0 right-0 w-64 h-64 blur-[100px] pointer-events-none transition-colors duration-1000 ${isAnalyzing ? 'bg-violet-600/20' : 'bg-red-600/10'}`} />
          </div>

        </div>
      </div>
    </div>
  );
}