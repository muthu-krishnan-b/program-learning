import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Code2, FileCode2, Trophy, Star,
  User, Settings, LogOut, Menu, X, Bell,
  Flame, Sparkles, Search, ChevronDown, CheckCircle2, Shield
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'My Courses', path: '/courses' },
  { icon: Code2, label: 'Coding Problems', path: '/problems' },
  { icon: FileCode2, label: 'Submissions', path: '/submissions' },
  { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  { icon: Star, label: 'Achievements', path: '/achievements' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'PL'

  return (
    <div className="min-h-screen bg-[#080d1a] text-slate-100 flex font-sans antialiased overflow-x-hidden">

      {/* ── MOBILE OVERLAY ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col
        bg-[#0c1322] border-r border-slate-800/80
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 p-0.5 shadow-lg shadow-teal-500/25 flex items-center justify-center">
              <div className="w-full h-full bg-[#09101d] rounded-[14px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-teal-400" />
              </div>
            </div>
            <div>
              <span className="text-base font-extrabold text-white tracking-tight flex items-center gap-1.5">
                Program Learning
              </span>
              <span className="text-[10px] text-teal-400 font-semibold uppercase tracking-wider block">
                {user?.role === 'admin' ? 'Faculty Admin' : 'Student Portal'}
              </span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Main Menu
          </div>
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path || (path === '/dashboard' && location.pathname === '/')
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-slate-950' : 'text-slate-400 group-hover:text-teal-400'
                  }`}
                />
                {label}
                {label === 'Coding Problems' && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold">
                    200+
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User Profile Card in Sidebar */}
        <div className="p-4 border-t border-slate-800/80 bg-[#090f1c]/60">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 text-slate-950 flex items-center justify-center font-bold text-sm shadow-md flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Student'}</p>
              <p className="text-[11px] text-teal-400 truncate capitalize flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                {user?.role || 'Student'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-[#0c1322]/90 backdrop-blur-md border-b border-slate-800/80">
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <p className="text-xs font-medium text-slate-400">Welcome back,</p>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                {user?.name || 'Student'}
                {user?.college && (
                  <span className="hidden md:inline-block text-[11px] font-normal text-slate-400">
                    • {user.college}
                  </span>
                )}
              </h2>
            </div>
          </div>

          {/* Quick Info & Actions */}
          <div className="flex items-center gap-3">
            
            {/* Coding Streak Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold shadow-sm">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{user?.codingStreak || 7} Day Streak</span>
            </div>

            {/* Total Points */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>{(user?.totalPoints || 1420).toLocaleString()} pts</span>
            </div>

            {/* Notification Bell */}
            <button
              onClick={() => alert('No new notifications')}
              className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-teal-400" />
            </button>

          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  )
}
