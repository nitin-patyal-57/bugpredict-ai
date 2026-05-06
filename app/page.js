"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, ShieldAlert, Activity, Zap, 
  Code2, GitPullRequest, CheckCircle2, Star, 
  GitCommit, Terminal, GitBranch 
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0F] text-[#F8F8FF] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Catch Bugs Before <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
            Your Users Do
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-xl text-[#9CA3AF] mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          BugPredict AI acts as your senior engineering co-pilot. It scans every Pull Request, predicts risk factors, and suggests code fixes instantly.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link href="/login" className="px-8 py-4 rounded-full bg-[#7C3AED] hover:bg-[#5B21B6] text-white font-semibold transition flex items-center justify-center gap-2 shadow-[0_0_30px_-5px_rgba(124,58,237,0.5)]">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
        <Link href="/demo" className="px-8 py-4 rounded-full border border-[#1E1E2E] hover:bg-[#111118] text-white font-semibold transition flex items-center justify-center">
  See Live Demo
</Link>
        </motion.div>
      </section>

      {/* 2. SOCIAL PROOF */}
      <section className="py-10 border-y border-[#1E1E2E] bg-[#111118]/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-[#9CA3AF] mb-6 tracking-widest uppercase">Trusted by 2,000+ engineering teams</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 bg-white rounded-sm"/> Vercel</span>
            <span className="text-xl font-bold flex items-center gap-2"><div className="w-4 h-4 border-2 border-white rounded-full"/> Linear</span>
            <span className="text-xl font-bold font-serif">Notion</span>
            <span className="text-xl font-bold flex items-center gap-2"><GitCommit className="w-5 h-5"/> GitHub</span>
            <span className="text-xl font-bold font-mono">Stripe</span>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-24 relative z-10 bg-[#0A0A0F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How BugPredict Works</h2>
            <p className="text-[#9CA3AF]">Set up in minutes. Catch bugs forever.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-violet-500/0 via-violet-500/20 to-violet-500/0" />
            
            <StepCard step="1" icon={<GitBranch />} title="Connect your repo" desc="Install our GitHub App in one click. No complex CI configurations required." />
            <StepCard step="2" icon={<Terminal />} title="AI scans your PRs" desc="Gemini 1.5 Pro instantly analyzes every new line of code for logic errors." />
            <StepCard step="3" icon={<ShieldAlert />} title="Get your risk score" desc="Receive a 0-100 score, root cause explanations, and copy-paste code fixes." />
          </div>
        </div>
      </section>

      {/* 4. FEATURES GRID */}
      <section className="py-24 relative z-10 bg-[#111118] border-y border-[#1E1E2E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Supercharge your code review</h2>
            <p className="text-[#9CA3AF]">Stop merging vulnerabilities. Start shipping faster.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard icon={<Zap />} title="Instant PR Analysis" desc="Get actionable feedback within 3 seconds of opening a pull request." />
            <FeatureCard icon={<Activity />} title="Risk Scoring (0-100)" desc="Know immediately which PRs need the most senior engineering attention." />
            <FeatureCard icon={<Code2 />} title="Auto-Fix Suggestions" desc="Copy-paste ready code blocks to resolve predicted vulnerabilities." />
            <FeatureCard icon={<ShieldAlert />} title="Root Cause Explanations" desc="Understand exactly *why* a block of code might fail in edge cases." />
            <FeatureCard icon={<GitPullRequest />} title="Slack & Jira Alerts" desc="Integrate risk alerts directly into your team's existing workflow." />
            <FeatureCard icon={<CheckCircle2 />} title="Team Dashboards" desc="Track code quality and bug resolution metrics over time." />
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-[#0A0A0F]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Loved by developers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <TestimonialCard 
              quote="BugPredict AI caught a race condition in our payment service that would have caused massive data loss. Worth every penny."
              name="Sarah Chen" role="Staff Engineer @ Vercel"
            />
            <TestimonialCard 
              quote="We reduced our production bug rate by 67% in the first month. The AI explanations are shockingly accurate."
              name="Marcus Webb" role="CTO @ Linear"
            />
            <TestimonialCard 
              quote="Setup took 4 minutes. The Slack integration means our team never misses a high-risk PR again."
              name="Priya Nair" role="Engineering Manager @ Notion"
            />
          </div>
        </div>
      </section>

      {/* 6. PRICING */}
      <section id="pricing" className="py-24 bg-[#111118] border-y border-[#1E1E2E]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Simple, transparent pricing</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="border border-[#1E1E2E] rounded-2xl p-8 bg-[#0A0A0F]">
              <h3 className="text-xl font-bold mb-2">Hobby</h3>
              <div className="text-4xl font-extrabold mb-6">$0<span className="text-lg text-[#9CA3AF] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[#9CA3AF] text-sm">
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> 50 PRs / month</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> 1 Repository</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> Basic Risk Scores</li>
              </ul>
              <Link href="/login" className="block text-center w-full py-3 rounded-lg border border-[#1E1E2E] hover:bg-[#1A1A24] transition font-medium">Get Started</Link>
            </div>

            {/* Pro */}
            <div className="border-2 border-[#7C3AED] rounded-2xl p-8 relative bg-[#0A0A0F] shadow-[0_0_40px_-10px_rgba(124,58,237,0.3)] transform md:-translate-y-4">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#7C3AED] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase">Most Popular</span>
              <h3 className="text-xl font-bold mb-2 text-violet-400">Pro</h3>
              <div className="text-4xl font-extrabold mb-6">$29<span className="text-lg text-[#9CA3AF] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[#F8F8FF] text-sm">
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-violet-400 w-4 h-4"/> Unlimited PRs</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-violet-400 w-4 h-4"/> 5 Repositories</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-violet-400 w-4 h-4"/> Auto-fix suggestions</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-violet-400 w-4 h-4"/> Priority Support</li>
              </ul>
              <Link href="/login" className="block text-center w-full py-3 rounded-lg bg-[#7C3AED] font-bold hover:bg-[#5B21B6] transition shadow-lg shadow-violet-500/20">Upgrade to Pro</Link>
            </div>

            {/* Team */}
            <div className="border border-[#1E1E2E] rounded-2xl p-8 bg-[#0A0A0F]">
              <h3 className="text-xl font-bold mb-2">Team</h3>
              <div className="text-4xl font-extrabold mb-6">$99<span className="text-lg text-[#9CA3AF] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[#9CA3AF] text-sm">
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> Everything in Pro</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> Unlimited Repositories</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> Slack & Jira Integration</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="text-[#10B981] w-4 h-4"/> Team Dashboard</li>
              </ul>
              <Link href="/login" className="block text-center w-full py-3 rounded-lg border border-[#1E1E2E] hover:bg-[#1A1A24] transition font-medium">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-24 relative overflow-hidden bg-[#0A0A0F]">
        <div className="absolute inset-0 bg-violet-600/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Ready to ship bug-free code?</h2>
          <p className="text-xl text-[#9CA3AF] mb-10">Join 2,000+ teams who catch bugs before their users do.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-[#111118] border border-[#1E1E2E] rounded-full px-6 py-4 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
            <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition whitespace-nowrap">
              Get Started Free
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

// Sub-components
function StepCard({ step, icon, title, desc }) {
  return (
    <div className="relative p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] text-center flex flex-col items-center">
      <div className="w-14 h-14 bg-[#0A0A0F] border-2 border-violet-500/30 text-violet-400 rounded-full flex items-center justify-center mb-6 relative z-10">
        {icon}
        <div className="absolute -top-3 -right-3 w-6 h-6 bg-violet-600 text-white rounded-full text-xs font-bold flex items-center justify-center border-2 border-[#111118]">
          {step}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-[#9CA3AF] leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="p-6 rounded-2xl bg-[#0A0A0F] border border-[#1E1E2E] group transition-colors hover:border-violet-500/30">
      <div className="w-12 h-12 bg-violet-500/10 text-violet-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-[#9CA3AF] leading-relaxed text-sm">{desc}</p>
    </motion.div>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <div className="p-8 rounded-2xl bg-[#111118] border border-[#1E1E2E] flex flex-col justify-between">
      <div>
        <div className="flex gap-1 text-violet-400 mb-6">
          <Star className="w-4 h-4 fill-current"/>
          <Star className="w-4 h-4 fill-current"/>
          <Star className="w-4 h-4 fill-current"/>
          <Star className="w-4 h-4 fill-current"/>
          <Star className="w-4 h-4 fill-current"/>
        </div>
        <p className="text-[#F8F8FF] leading-relaxed mb-8">"{quote}"</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500" />
        <div>
          <h4 className="font-bold text-sm">{name}</h4>
          <p className="text-xs text-[#9CA3AF]">{role}</p>
        </div>
      </div>
    </div>
  );
}