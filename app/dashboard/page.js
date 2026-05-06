"use client";

import { Activity, Bug, Clock, GitPullRequest, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for the Recharts graph
const chartData = [
  { name: 'Mon', score: 34 }, { name: 'Tue', score: 45 }, { name: 'Wed', score: 28 },
  { name: 'Thu', score: 72 }, { name: 'Fri', score: 41 }, { name: 'Sat', score: 12 }, { name: 'Sun', score: 25 },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-10">
      
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total PRs Scanned" value="1,247" icon={GitPullRequest} trend="+12%" />
        <MetricCard title="Bugs Caught" value="89" icon={Bug} trend="+4%" />
        <MetricCard title="Avg Risk Score" value="34" icon={Activity} trend="-2%" trendGood={true} />
        <MetricCard title="Hours Saved" value="312h" icon={Clock} trend="+18%" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Main Chart (Takes up 2 columns) */}
        <div className="lg:col-span-2 bg-[#111118] border border-[#1E1E2E] rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Average Risk Score Trend</h2>
            <select className="bg-[#0A0A0F] border border-[#1E1E2E] text-sm rounded-lg px-3 py-1.5 text-[#9CA3AF] outline-none focus:border-violet-500">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid #1E1E2E', borderRadius: '8px' }}
                  itemStyle={{ color: '#F8F8FF', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Feed (Takes up 1 column) */}
        <div className="bg-[#111118] border border-[#1E1E2E] rounded-xl p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-bold mb-6">Recent Scans</h2>
          <div className="space-y-2 flex-1">
            <FeedItem pr="Update auth middleware" repo="frontend-web" score={84} time="2m ago" />
            <FeedItem pr="Fix memory leak in worker" repo="backend-api" score={42} time="15m ago" />
            <FeedItem pr="Add Stripe billing portal" repo="frontend-web" score={12} time="1h ago" />
            <FeedItem pr="Bump dependencies" repo="backend-api" score={5} time="3h ago" />
            <FeedItem pr="Refactor Redis cache" repo="backend-api" score={68} time="5h ago" />
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors">
            View all predictions →
          </button>
        </div>
      </div>
    </div>
  );
}

// Sub-components
function MetricCard({ title, value, icon: Icon, trend, trendGood = false }) {
  const isPositive = trend.startsWith('+');
  const isFavorable = (isPositive && !trendGood) || (!isPositive && trendGood);
  
  return (
    <div className="bg-[#111118] border border-[#1E1E2E] rounded-xl p-6 flex flex-col shadow-sm relative overflow-hidden">
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="w-10 h-10 rounded-lg bg-[#0A0A0F] border border-[#1E1E2E] flex items-center justify-center shadow-inner">
          <Icon className="w-5 h-5 text-violet-400" />
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 border ${isFavorable ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
          {isFavorable ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>}
          {trend}
        </span>
      </div>
      <h3 className="text-[#9CA3AF] text-sm font-medium mb-1 relative z-10">{title}</h3>
      <p className="text-3xl font-bold text-white relative z-10">{value}</p>
    </div>
  );
}

function FeedItem({ pr, repo, score, time }) {
  let scoreColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  if (score > 30) scoreColor = "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  if (score > 70) scoreColor = "bg-red-500/10 text-red-400 border-red-500/20";

  return (
    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1A1A24] transition cursor-pointer border border-transparent hover:border-[#2A2A35] group">
      <div className="overflow-hidden pr-4">
        <p className="text-sm font-bold text-white truncate group-hover:text-violet-400 transition-colors">{pr}</p>
        <p className="text-xs text-[#9CA3AF] mt-0.5">{repo} • {time}</p>
      </div>
      <div className={`shrink-0 px-2.5 py-1 rounded-md border text-xs font-bold ${scoreColor}`}>
        {score}
      </div>
    </div>
  );
}