import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, Code2, CheckCircle2, TrendingUp, Flame, Award,
  ChevronRight, Clock, Star, Zap, Target, BarChart2,
  ArrowUpRight, Play, Check, AlertCircle, ArrowRight, ShieldCheck, Terminal
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts'
import DashboardLayout from '../layouts/DashboardLayout'
import { useAuth } from '../context/AuthContext'

const activityData = [
  { day: 'Mon', problems: 3, time: 45 },
  { day: 'Tue', problems: 6, time: 90 },
  { day: 'Wed', problems: 2, time: 30 },
  { day: 'Thu', problems: 8, time: 120 },
  { day: 'Fri', problems: 5, time: 60 },
  { day: 'Sat', problems: 10, time: 150 },
  { day: 'Sun', problems: 7, time: 85 },
]

const progressData = [
  { week: 'W1', score: 45 },
  { week: 'W2', score: 60 },
  { week: 'W3', score: 55 },
  { week: 'W4', score: 75 },
  { week: 'W5', score: 70 },
  { week: 'W6', score: 85 },
  { week: 'W7', score: 82 },
  { week: 'W8', score: 94 },
]

const langData = [
  { name: 'Python', value: 40, color: '#0ea5e9' },
  { name: 'Java', value: 25, color: '#10b981' },
  { name: 'C++', value: 20, color: '#6366f1' },
  { name: 'JavaScript', value: 15, color: '#f59e0b' },
]

const recentSubmissions = [
  { id: 1, problem: 'Two Sum Problem', lang: 'Python', status: 'Accepted', score: '100/100', time: '0.08s', memory: '14.2 MB', ago: '20 mins ago' },
  { id: 2, problem: 'Reverse Linked List', lang: 'Java', status: 'Accepted', score: '100/100', time: '0.14s', memory: '18.5 MB', ago: '3 hrs ago' },
  { id: 3, problem: 'Binary Search Algorithm', lang: 'C++', status: 'Wrong Answer', score: '60/100', time: '0.05s', memory: '11.0 MB', ago: '1 day ago' },
  { id: 4, problem: 'Valid Parentheses', lang: 'Python', status: 'Accepted', score: '100/100', time: '0.04s', memory: '13.8 MB', ago: '2 days ago' },
  { id: 5, problem: 'Longest Substring Without Repeats', lang: 'JavaScript', status: 'Time Limit Exceeded', score: '30/100', time: '2.01s', memory: '34.2 MB', ago: '3 days ago' },
]

const activeCourses = [
  { id: 1, title: 'Python Programming Masterclass', icon: '🐍', progress: 68, completedLessons: 17, totalLessons: 25, category: 'Core Language', level: 'Beginner to Advanced' },
  { id: 2, title: 'Data Structures & Algorithms', icon: '⚡', progress: 42, completedLessons: 10, totalLessons: 24, category: 'Computer Science', level: 'Intermediate' },
  { id: 3, title: 'Object Oriented Java Programming', icon: '☕', progress: 25, completedLessons: 5, totalLessons: 20, category: 'Enterprise Dev', level: 'Intermediate' },
]

const leaderboardUsers = [
  { rank: 1, name: 'Siddharth Rao', college: 'IIT Madras', points: 4250, solved: 148, isMe: false },
  { rank: 2, name: 'Pooja Sharma', college: 'NIT Trichy', points: 3980, solved: 135, isMe: false },
  { rank: 3, name: 'Kavita Menon', college: 'BITS Pilani', points: 3710, solved: 120, isMe: false },
  { rank: 6, name: 'You (Alex Johnson)', college: 'College of Engg', points: 1420, solved: 58, isMe: true },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [chartTab, setChartTab] = useState('activity') // 'activity' | 'score'

  const stats = [
    { label: 'Courses Enrolled', value: '4', sub: '2 in progress', icon: BookOpen, gradient: 'from-cyan-500 to-blue-500', trend: '+1 this month' },
    { label: 'Problems Solved', value: '58', sub: 'Out of 200 total', icon: CheckCircle2, gradient: 'from-teal-500 to-emerald-500', trend: '+8 this week' },
    { label: 'Evaluation Success Rate', value: '82.4%', sub: 'Test cases passed', icon: Target, gradient: 'from-emerald-500 to-teal-600', trend: '+4.2% up' },
    { label: 'Average Score', value: '88/100', sub: 'Across 74 submissions', icon: TrendingUp, gradient: 'from-indigo-500 to-purple-500', trend: 'Top 10%' },
    { label: 'Coding Streak', value: `${user?.codingStreak || 7} Days`, sub: 'Current active streak', icon: Flame, gradient: 'from-amber-500 to-orange-500', trend: 'Personal Best' },
    { label: 'Total Points', value: (user?.totalPoints || 1420).toLocaleString(), sub: 'Rank #6 in your batch', icon: Award, gradient: 'from-purple-500 to-pink-500', trend: '+150 pts today' },
  ]

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 font-sans">

        {/* ── TOP BANNER ── */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#10243e] via-[#0d1e35] to-[#0d2830] p-6 lg:p-8 border border-teal-500/20 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-teal-400" />
                Continuous Learning Active
              </div>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                Welcome to your Learning Space, <span className="text-teal-400">{user?.name || 'Student'}</span>!
              </h1>
              <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                You are on a <strong className="text-amber-400">{user?.codingStreak || 7} day coding streak</strong>. Solve today’s challenge to earn +50 bonus points and maintain your leaderboard position.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => alert('Launching Problem Editor...')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center gap-2 transition-all active:scale-[0.98]"
              >
                <Play className="w-4 h-4 fill-current" />
                Solve Daily Challenge
              </button>
            </div>
          </div>
        </div>

        {/* ── 6 KEY STATS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {stats.map((s, idx) => {
            const Icon = s.icon
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#0f172a]/90 border border-slate-800 hover:border-teal-500/40 transition-all duration-300 shadow-lg flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400">{s.label}</span>
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${s.gradient} flex items-center justify-center text-white shadow-md`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white tracking-tight group-hover:text-teal-300 transition-colors">
                    {s.value}
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80 text-[11px]">
                    <span className="text-slate-500 truncate">{s.sub}</span>
                    <span className="font-semibold text-teal-400 flex-shrink-0">{s.trend}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── CHARTS ROW: PERFORMANCE OVERVIEW & LANGUAGE BREAKDOWN ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Performance Chart (8 cols) */}
          <div className="lg:col-span-8 p-6 rounded-3xl bg-[#0f172a]/90 border border-slate-800 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-teal-400" />
                  Learning Activity & Score Analytics
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Problems solved and automatic evaluation score trends</p>
              </div>

              {/* Chart Toggle */}
              <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <button
                  onClick={() => setChartTab('activity')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    chartTab === 'activity'
                      ? 'bg-teal-500 text-slate-950 font-bold shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Weekly Activity
                </button>
                <button
                  onClick={() => setChartTab('score')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    chartTab === 'score'
                      ? 'bg-teal-500 text-slate-950 font-bold shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Score Growth
                </button>
              </div>
            </div>

            {/* Recharts Component */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {chartTab === 'activity' ? (
                  <BarChart data={activityData} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#090e1a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      formatter={(val) => [`${val} Problems Solved`, 'Solved']}
                    />
                    <Bar dataKey="problems" radius={[8, 8, 0, 0]} fill="#0ea5e9" />
                  </BarChart>
                ) : (
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#090e1a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      formatter={(val) => [`${val}% Average`, 'Score']}
                    />
                    <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fill="url(#scoreGrad)" />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Language Breakdown (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-3xl bg-[#0f172a]/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight mb-1">
                Languages Used
              </h3>
              <p className="text-xs text-slate-400 mb-4">Submission distribution across languages</p>
            </div>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={langData}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {langData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#090e1a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                    formatter={(val) => [`${val}% of total code`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Language Badges */}
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800">
              {langData.map((l) => (
                <div key={l.name} className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-xs font-semibold text-slate-300">{l.name}</span>
                  <span className="ml-auto text-xs text-slate-500 font-mono">{l.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── ACTIVE ENROLLED COURSES ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Continue Your Courses</h3>
              <p className="text-xs text-slate-400">Pick up where you left off</p>
            </div>
            <button
              onClick={() => alert('Navigating to full course catalog...')}
              className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1"
            >
              Browse All Courses <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeCourses.map((c) => (
              <div
                key={c.id}
                className="p-6 rounded-3xl bg-[#0f172a]/90 border border-slate-800 hover:border-teal-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{c.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-800 text-teal-400 border border-slate-700">
                      {c.level}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                    {c.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{c.category}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{c.completedLessons} of {c.totalLessons} Lessons</span>
                    <span className="font-bold text-teal-400">{c.progress}%</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>

                  <button
                    onClick={() => alert(`Opening ${c.title}...`)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    Resume Next Lesson <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RECENT CODE EVALUATION SUBMISSIONS & LEADERBOARD ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Submissions Table (8 cols) */}
          <div className="lg:col-span-8 p-6 rounded-3xl bg-[#0f172a]/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-teal-400" />
                  Recent Code Evaluation Submissions
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Automated test case results from compiler sandbox</p>
              </div>
              <button
                onClick={() => alert('Navigating to full submissions history...')}
                className="text-xs font-semibold text-teal-400 hover:underline"
              >
                View History
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3 font-bold">Problem</th>
                    <th className="pb-3 font-bold">Language</th>
                    <th className="pb-3 font-bold">Evaluation Status</th>
                    <th className="pb-3 font-bold">Score</th>
                    <th className="pb-3 font-bold">Exec Time</th>
                    <th className="pb-3 font-bold">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {recentSubmissions.map((sub) => {
                    const isAccepted = sub.status === 'Accepted'
                    return (
                      <tr key={sub.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="py-3.5 pr-3 text-white font-semibold">
                          {sub.problem}
                        </td>
                        <td className="py-3.5 pr-3">
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                            {sub.lang}
                          </span>
                        </td>
                        <td className="py-3.5 pr-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              isAccepted
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            }`}
                          >
                            {isAccepted ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3.5 pr-3 font-mono font-bold text-white">
                          {sub.score}
                        </td>
                        <td className="py-3.5 pr-3 font-mono text-slate-400">
                          {sub.time}
                        </td>
                        <td className="py-3.5 text-slate-500">
                          {sub.ago}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Leaderboard Podium (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-3xl bg-[#0f172a]/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  Top Leaderboard
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Global
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4">Rankings updated automatically with every accepted submission.</p>

              {/* Leaderboard List */}
              <div className="space-y-2.5">
                {leaderboardUsers.map((u) => (
                  <div
                    key={u.rank}
                    className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                      u.isMe
                        ? 'bg-teal-950/40 border-teal-500/40 text-white'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ${
                        u.rank === 1
                          ? 'bg-amber-400 text-slate-950'
                          : u.rank === 2
                          ? 'bg-slate-300 text-slate-950'
                          : u.rank === 3
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {u.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${u.isMe ? 'text-teal-300' : 'text-white'}`}>
                        {u.name}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{u.college}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-teal-400">{u.points} pts</div>
                      <div className="text-[10px] text-slate-500">{u.solved} solved</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => alert('Navigating to full leaderboard...')}
              className="mt-6 w-full py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all text-center"
            >
              View Complete Rankings
            </button>
          </div>

        </div>

      </div>
    </DashboardLayout>
  )
}
