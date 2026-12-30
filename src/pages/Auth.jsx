import React, { useEffect, useState } from 'react'
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from 'react-icons/fi'
import './Auth.css'

const STORAGE_KEY = 'quickbite_user'

function Logo() {
  return (
    <div className="qb-logo">
      <span className="qb-logo-icon">♨</span>
      <div>
        <div className="qb-logo-name">Quick<span>Bite</span></div>
        <div className="qb-logo-tagline">Good Food Good Mood</div>
      </div>
    </div>
  )
}

function Field({ icon, type = 'text', placeholder, value, onChange, showPassword, onToggle }) {
  const password = type === 'password'
  return (
    <div className="auth-field">
      <span className="auth-field-icon">{icon}</span>
      <input
        type={password && showPassword ? 'text' : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={password ? 'current-password' : type === 'email' ? 'email' : 'name'}
      />
      {password && (
        <button type="button" className="eye-btn" onClick={onToggle} aria-label="Show password">
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </button>
      )}
    </div>
  )
}

function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setMessage('')
    setPassword('')
    setConfirmPassword('')
    setShowPassword(false)
    setShowConfirm(false)
  }, [mode])

  const switchMode = (nextMode) => setMode(nextMode)

  const submit = (event) => {
    event.preventDefault()
    setMessage('')

    if (mode === 'signup') {
      if (!name.trim() || !email.trim() || !password) {
        setMessage('Please fill all fields.')
        return
      }
      if (password.length < 6) {
        setMessage('Password must be at least 6 characters.')
        return
      }
      if (password !== confirmPassword) {
        setMessage('Passwords do not match.')
        return
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), password }))
      setMessage('Account created successfully. Please login.')
      setMode('login')
      setName('')
      setPassword('')
      setConfirmPassword('')
      return
    }

    const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!savedUser) {
      setMessage('No account found. Please sign up first.')
      return
    }

    if (email.trim().toLowerCase() !== savedUser.email || password !== savedUser.password) {
      setMessage('Invalid email or password.')
      return
    }

    if (remember) localStorage.setItem('quickbite_logged_in', 'true')
    onLogin(savedUser)
  }

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-form-panel">
          <Logo />

          <div className="auth-heading">
            <h1>{mode === 'login' ? 'Welcome Back!' : 'Create Your Account'}</h1>
            <p>{mode === 'login' ? 'Login to your account and continue your food journey.' : 'Join QuickBite and start ordering your favorite food.'}</p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && (
              <Field icon={<FiUser />} placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            )}

            <Field icon={<FiMail />} type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Field icon={<FiLock />} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} showPassword={showPassword} onToggle={() => setShowPassword(!showPassword)} />

            {mode === 'signup' ? (
              <Field icon={<FiLock />} type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} showPassword={showConfirm} onToggle={() => setShowConfirm(!showConfirm)} />
            ) : (
              <div className="auth-options">
                <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> <span>Remember me</span></label>
                <button type="button" className="forgot-btn" onClick={() => setMessage('Password reset can be connected to a backend later.')}>Forgot password?</button>
              </div>
            )}

            {message && <div className="auth-message">{message}</div>}

            <button className="auth-submit" type="submit">{mode === 'login' ? 'Login' : 'Sign Up'}</button>
          </form>

          <div className="auth-divider"><span>or</span></div>
          <button className="google-btn" type="button" onClick={() => setMessage('Google login can be connected with Firebase/OAuth later.')}>
            <span className="google-g">G</span> Continue with Google
          </button>

          <p className="switch-text">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button type="button" onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}>
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </section>

        <section className={`auth-image-panel ${mode === 'signup' ? 'signup-image' : 'login-image'}`}>
          <div className="image-overlay" />
          <div className="image-copy">
            <h2>{mode === 'login' ? 'Delicious Food\nDelivered To Your Door' : 'Fresh Food\nFresh Vibes'}</h2>
            <p>{mode === 'login' ? 'Fresh  ·  Tasty  ·  Fast' : 'Order  ·  Eat  ·  Enjoy'}</p>
            <span className="orange-line" />
            <div className="good-mood">Good<br />Food<br />Good<br />Mood ♡</div>
          </div>
          <div className="orange-shape" />
        </section>
      </div>
    </div>
  )
}

export default Auth
