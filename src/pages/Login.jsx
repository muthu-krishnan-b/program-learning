import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Code2, Mail, Lock, ArrowRight, Eye, EyeOff, Loader2,
  Sparkles
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const canvasRef = useRef(null)

  const [form, setForm] = useState({
    email: '',
    password: '',
    remember: true
  })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Floating background canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.45,
      speedY: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.35 + 0.15,
      codeChar: ['< / >', '{ }', '01', 'fn()', 'def', '=>', '::', '[]', 'import', 'const'][Math.floor(Math.random() * 10)]
    }))

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.14 * (1 - dist / 110)})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      particles.forEach((p, idx) => {
        p.x += p.speedX
        p.y += p.speedY

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.fillStyle = `rgba(129, 140, 248, ${p.alpha * 0.75})`
        ctx.font = '10px monospace'
        if (idx % 2 === 0) {
          ctx.fillText(p.codeChar, p.x, p.y)
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  // 1-Click Student Demo Autofill
  const fillStudentDemo = () => {
    setForm({
      email: 'student@codelearn.com',
      password: 'Student@123',
      remember: true
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password) {
      setError('Please fill in both email and password.')
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 600))

    const lowerEmail = form.email.trim().toLowerCase()

    if (
      lowerEmail === 'student@codelearn.com' ||
      form.password.length >= 6
    ) {
      login({
        id: 'std_1',
        name: lowerEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Alex Johnson',
        email: lowerEmail,
        role: 'student',
        college: 'College of Engineering & Technology',
        department: 'Computer Science & Engineering',
        year: '3rd Year',
        totalPoints: 1420,
        codingStreak: 7,
        avatar: null
      })
      navigate('/dashboard')
    } else {
      setError('Invalid credentials. Password must be at least 6 characters.')
    }

    setLoading(false)
  }

  return (
    <div className="pl-auth-wrapper">
      
      {/* Background Animated Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] rounded-full bg-cyan-500/18 blur-[130px] pointer-events-none" />

      {/* Centered Modern Card */}
      <div className="pl-single-card">
        
        {/* Brand Header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1.5px] flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
            <div className="w-full h-full bg-[#0d1424] rounded-[10px] flex items-center justify-center">
              <Code2 className="w-6 h-6 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white leading-none">
                Program Learning
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 leading-none">
                v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-1">
              Automatic Code Evaluation Platform
            </p>
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Sign In
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Welcome back! Enter your credentials to continue.
          </p>
        </div>

        {/* 1-Click Student Demo Quick Fill */}
        <div className="mb-5">
          <button
            type="button"
            onClick={fillStudentDemo}
            className="pl-demo-btn group"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
              <span className="font-semibold text-xs sm:text-sm">1-Click Student Demo</span>
            </span>
            <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200 font-semibold border border-indigo-500/35">
              Autofill
            </span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Email */}
          <div className="pl-input-group">
            <label className="pl-label">Email Address</label>
            <div className="pl-input-wrapper">
              <span className="pl-input-icon">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="student@codelearn.com"
                className="pl-input"
              />
            </div>
          </div>

          {/* Password */}
          <div className="pl-input-group">
            <label className="pl-label">Password</label>
            <div className="pl-input-wrapper">
              <span className="pl-input-icon">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="••••••••"
                className="pl-input"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="pl-pass-toggle"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between mb-4 mt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm text-slate-300 font-medium">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => handleChange('remember', e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Keep me signed in</span>
            </label>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="pl-btn-primary"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in…</span>
              </>
            ) : (
              <>
                <span>Sign In to Program Learning</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

        {/* Footer Link */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 text-center">
          <p className="text-xs sm:text-sm text-slate-400">
            New to Program Learning?{' '}
            <Link
              to="/register"
              className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Create Student Account →
            </Link>
          </p>
        </div>

      </div>

    </div>
  )
}
