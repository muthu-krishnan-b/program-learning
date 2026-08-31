import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Code2, Mail, Lock, User, Phone, Building2, BookOpen, GraduationCap,
  ArrowRight, ArrowLeft, CheckCircle2, Terminal,
  Eye, EyeOff, Loader2, Check
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Data Science & AI',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'MCA / BCA',
  'M.Sc. / B.Sc. Computer Science',
  'Other'
]

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post Graduate / Alumni']

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const canvasRef = useRef(null)

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    college: '',
    department: '',
    year: '',
    terms: true
  })
  const [errors, setErrors] = useState({})
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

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

  const getStrength = (pw) => {
    let s = 0
    if (pw.length >= 8) s++
    if (/[A-Z]/.test(pw)) s++
    if (/[0-9]/.test(pw)) s++
    if (/[^A-Za-z0-9]/.test(pw)) s++
    return s
  }

  const strength = getStrength(form.password)
  const strengthLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = ['#64748b', '#ef4444', '#f59e0b', '#06b6d4', '#10b981']

  const setField = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateCurrentStep = () => {
    const errs = {}
    if (step === 1) {
      if (!form.name.trim()) errs.name = 'Full name is required'
      if (!form.email.trim()) errs.email = 'Email address is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        errs.email = 'Please enter a valid email address'
      }
      if (!form.phone.trim()) errs.phone = 'Phone number is required'
      else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) {
        errs.phone = 'Please enter a valid phone number'
      }
      if (!form.password) errs.password = 'Password is required'
      else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
      if (!form.confirmPassword) errs.confirmPassword = 'Confirm password is required'
      else if (form.password !== form.confirmPassword) {
        errs.confirmPassword = 'Passwords do not match'
      }
    } else if (step === 2) {
      if (!form.college.trim()) errs.college = 'College or University name is required'
      if (!form.department) errs.department = 'Please select your department'
      if (!form.year) errs.year = 'Please select your year of study'
      if (!form.terms) errs.terms = 'You must agree to terms to proceed'
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleNext = (e) => {
    e.preventDefault()
    if (validateCurrentStep()) {
      setStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateCurrentStep()) return

    setLoading(true)
    await new Promise(r => setTimeout(r, 900))

    const newUser = {
      id: Date.now().toString(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      role: 'student',
      college: form.college.trim(),
      department: form.department,
      year: form.year,
      totalPoints: 250,
      codingStreak: 1,
      avatar: null
    }

    login(newUser)
    setLoading(false)
    navigate('/dashboard')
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
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1.5px] flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
            <div className="w-full h-full bg-[#0d1424] rounded-[9px] flex items-center justify-center">
              <Code2 className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-white leading-none">
                Program Learning
              </span>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 leading-none">
                v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Automatic Code Evaluation Platform
            </p>
          </div>
        </div>

        {/* Header Title & Stepper */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800/80">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Create Account</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {step === 1 ? 'Step 1 of 2: Account & Security' : 'Step 2 of 2: Academic Profile'}
            </p>
          </div>

          {/* Stepper Progress */}
          <div className="flex items-center gap-2">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    step === s
                      ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md shadow-indigo-500/30 ring-2 ring-indigo-400/50'
                      : step > s
                      ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-300'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {step > s ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : s}
                </div>
                {s < 2 && (
                  <div
                    className={`w-5 h-0.5 rounded-full transition-all duration-300 ${
                      step > s ? 'bg-emerald-500' : 'bg-slate-800'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={step === 2 ? handleSubmit : handleNext}>
          
          {/* ─── STEP 1: ACCOUNT & SECURITY ─── */}
          {step === 1 && (
            <div className="space-y-3">
              {/* Full Name */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="Alex Johnson"
                    className="pl-input"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    placeholder="alex.johnson@university.edu"
                    className="pl-input"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>

              {/* Phone Number */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Phone Number <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="pl-input"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
              </div>

              {/* Password */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Password <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => setField('password', e.target.value)}
                    placeholder="At least 8 characters"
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
                {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password}</p>}

                {/* Password Strength Indicator */}
                {form.password && (
                  <div className="mt-1.5">
                    <div className="flex items-center justify-between text-[11px] mb-0.5">
                      <span className="text-slate-400">Strength:</span>
                      <span style={{ color: strengthColors[strength] }} className="font-semibold">
                        {strengthLabels[strength]}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex gap-1">
                      {[1, 2, 3, 4].map((bar) => (
                        <div
                          key={bar}
                          className="h-full flex-1 rounded-full transition-all duration-300"
                          style={{
                            backgroundColor: strength >= bar ? strengthColors[strength] : '#334155'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Confirm Password <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    required
                    value={form.confirmPassword}
                    onChange={(e) => setField('confirmPassword', e.target.value)}
                    placeholder="Re-enter password"
                    className="pl-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="pl-pass-toggle"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs text-rose-400">{errors.confirmPassword}</p>}
              </div>
            </div>
          )}

          {/* ─── STEP 2: ACADEMIC PROFILE ─── */}
          {step === 2 && (
            <div className="space-y-3.5">
              {/* College */}
              <div className="pl-input-group">
                <label className="pl-label">
                  College / University <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={form.college}
                    onChange={(e) => setField('college', e.target.value)}
                    placeholder="e.g. National Institute of Technology"
                    className="pl-input"
                  />
                </div>
                {errors.college && <p className="mt-1 text-xs text-rose-400">{errors.college}</p>}
              </div>

              {/* Department */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Department / Major <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <select
                    value={form.department}
                    onChange={(e) => setField('department', e.target.value)}
                    className="pl-input"
                  >
                    <option value="" disabled className="bg-slate-900 text-slate-400">Select Department</option>
                    {DEPARTMENTS.map((dept, i) => (
                      <option key={i} value={dept} className="bg-slate-900 text-white">{dept}</option>
                    ))}
                  </select>
                </div>
                {errors.department && <p className="mt-1 text-xs text-rose-400">{errors.department}</p>}
              </div>

              {/* Year */}
              <div className="pl-input-group">
                <label className="pl-label">
                  Year of Study <span className="text-rose-400">*</span>
                </label>
                <div className="pl-input-wrapper">
                  <span className="pl-input-icon">
                    <GraduationCap className="w-4 h-4" />
                  </span>
                  <select
                    value={form.year}
                    onChange={(e) => setField('year', e.target.value)}
                    className="pl-input"
                  >
                    <option value="" disabled className="bg-slate-900 text-slate-400">Select Year</option>
                    {YEARS.map((yr, i) => (
                      <option key={i} value={yr} className="bg-slate-900 text-white">{yr}</option>
                    ))}
                  </select>
                </div>
                {errors.year && <p className="mt-1 text-xs text-rose-400">{errors.year}</p>}
              </div>

              {/* Terms Checkbox */}
              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(e) => setField('terms', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>I agree to Terms of Service &amp; Code of Conduct</span>
                </label>
                {errors.terms && <p className="mt-1 text-xs text-rose-400">{errors.terms}</p>}
              </div>
            </div>
          )}

          {/* Navigation Actions */}
          <div className="flex items-center gap-2.5 mt-5">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="pl-btn-primary flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account…</span>
                </>
              ) : step === 1 ? (
                <>
                  <span>Next: Academic Info</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

        {/* Footer Link */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 text-center">
          <p className="text-xs sm:text-sm text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Sign In →
            </Link>
          </p>
        </div>

      </div>

    </div>
  )
}
