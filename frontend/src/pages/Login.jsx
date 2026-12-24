import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const SECURITY_QUESTIONS = [
  "What is your pet's name?",
  "What is your mother's maiden name?",
  "What city were you born in?",
  "What is your childhood nickname?",
  "What was your first school's name?",
]

const Login = () => {
  const [currentState, setCurrentState] = useState('Login') // 'Login' | 'Sign Up' | 'Forgot'
  const [forgotStep, setForgotStep] = useState(1) // 1: enter email, 2: answer + new password
  const [submitting, setSubmitting] = useState(false)

  const { token, setToken, navigate, backendUrl } = useContext(ShopContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [securityQuestion, setSecurityQuestion] = useState(SECURITY_QUESTIONS[0])
  const [securityAnswer, setSecurityAnswer] = useState('')
  const [fetchedQuestion, setFetchedQuestion] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const switchMode = (mode) => {
    setCurrentState(mode)
    setForgotStep(1)
    setSecurityAnswer('')
    setNewPassword('')
    setFetchedQuestion('')
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)

    try {
      const cleanEmail = email.trim().toLowerCase()

      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', {
          name: name.trim(),
          email: cleanEmail,
          password,
          securityQuestion,
          securityAnswer: securityAnswer.trim(),
        })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Account created successfully!')
        } else {
          toast.error(response.data.message)
        }
      } else if (currentState === 'Login') {
        const response = await axios.post(backendUrl + '/api/user/login', {
          email: cleanEmail,
          password,
        })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          toast.success('Welcome back!')
        } else {
          toast.error(response.data.message)
        }
      } else if (currentState === 'Forgot') {
        if (forgotStep === 1) {
          const response = await axios.post(backendUrl + '/api/user/forgot-question', {
            email: cleanEmail,
          })
          if (response.data.success) {
            setFetchedQuestion(response.data.question)
            setForgotStep(2)
          } else {
            toast.error(response.data.message)
          }
        } else {
          const response = await axios.post(backendUrl + '/api/user/reset-password', {
            email: cleanEmail,
            securityAnswer: securityAnswer.trim(),
            newPassword,
          })
          if (response.data.success) {
            toast.success(response.data.message)
            setPassword('')
            switchMode('Login')
          } else {
            toast.error(response.data.message)
          }
        }
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token, navigate])

  const inputClass =
    'w-full bg-white px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#6b1025] focus:ring-1 focus:ring-[#6b1025]/20 transition'
  const labelClass = 'block text-xs font-semibold text-gray-700 mb-1'

  return (
    <div className='min-h-[75vh] flex items-center justify-center py-12 px-2'>
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-md rounded-3xl border border-[#efe0d9] bg-[#fdfaf8] p-6 sm:p-8 shadow-lg space-y-4 text-gray-800'
      >
        <div className='text-center mb-2'>
          <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b64400]'>
            Moni Soni Royal Collection
          </p>
          <h1 className='prata-regular text-3xl text-[#6b1025] mt-1'>
            {currentState === 'Forgot' ? 'Reset Password' : currentState}
          </h1>
          {currentState === 'Forgot' && (
            <p className='text-xs text-gray-500 mt-1'>
              {forgotStep === 1
                ? 'Enter your email to fetch your security question'
                : 'Answer your security question to set a new password'}
            </p>
          )}
        </div>

        {/* SIGN UP: Name */}
        {currentState === 'Sign Up' && (
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type='text'
              className={inputClass}
              placeholder='Enter your name'
              required
            />
          </div>
        )}

        {/* Email (all modes) */}
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type='email'
            disabled={currentState === 'Forgot' && forgotStep === 2}
            className={`${inputClass} disabled:bg-gray-100 disabled:text-gray-500`}
            placeholder='you@example.com'
            required
          />
        </div>

        {/* Login & Sign Up: Password */}
        {(currentState === 'Login' || currentState === 'Sign Up') && (
          <div>
            <label className={labelClass}>
              Password * {currentState === 'Sign Up' && <span className='text-gray-400 font-normal'>(min. 8 characters)</span>}
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type='password'
              minLength={currentState === 'Sign Up' ? 8 : undefined}
              className={inputClass}
              placeholder='Enter password'
              required
            />
          </div>
        )}

        {/* Sign Up: Security Question + Answer */}
        {currentState === 'Sign Up' && (
          <div className='pt-2 border-t border-[#efe0d9] space-y-3'>
            <p className='text-[11px] font-semibold uppercase tracking-wider text-[#6b1025]'>
              Account Recovery (For Forgot Password)
            </p>
            <div>
              <label className={labelClass}>Security Question *</label>
              <select
                value={securityQuestion}
                onChange={(e) => setSecurityQuestion(e.target.value)}
                className={inputClass}
                required
              >
                {SECURITY_QUESTIONS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Security Answer *</label>
              <input
                onChange={(e) => setSecurityAnswer(e.target.value)}
                value={securityAnswer}
                type='text'
                className={inputClass}
                placeholder='Remember this answer to reset password'
                required
              />
            </div>
          </div>
        )}

        {/* Forgot Step 2: Question + Answer + New Password */}
        {currentState === 'Forgot' && forgotStep === 2 && (
          <div className='space-y-3 pt-1'>
            <div className='rounded-xl bg-white border border-[#e7d4ce] p-3.5'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-gray-400'>
                Your Security Question
              </p>
              <p className='text-sm font-semibold text-[#6b1025] mt-1'>
                {fetchedQuestion}
              </p>
            </div>

            <div>
              <label className={labelClass}>Your Answer *</label>
              <input
                onChange={(e) => setSecurityAnswer(e.target.value)}
                value={securityAnswer}
                type='text'
                className={inputClass}
                placeholder='Enter your security answer'
                required
              />
            </div>

            <div>
              <label className={labelClass}>New Password * <span className='text-gray-400 font-normal'>(min. 8 characters)</span></label>
              <input
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
                type='password'
                minLength={8}
                className={inputClass}
                placeholder='Enter new password'
                required
              />
            </div>
          </div>
        )}

        {/* Links */}
        <div className='flex items-center justify-between text-xs pt-1'>
          {currentState === 'Login' ? (
            <>
              <button
                type='button'
                onClick={() => switchMode('Forgot')}
                className='text-[#6b1025] hover:underline font-medium'
              >
                Forgot password?
              </button>
              <button
                type='button'
                onClick={() => switchMode('Sign Up')}
                className='text-gray-700 hover:text-[#6b1025] font-semibold'
              >
                Create account
              </button>
            </>
          ) : (
            <button
              type='button'
              onClick={() => switchMode('Login')}
              className='text-[#6b1025] hover:underline font-semibold mx-auto'
            >
              ← Back to Login
            </button>
          )}
        </div>

        <button
          type='submit'
          disabled={submitting}
          className='w-full py-3 rounded-xl bg-[#141414] hover:bg-black disabled:bg-gray-400 text-[#e8c77b] disabled:text-white text-sm font-semibold tracking-wider uppercase transition shadow-md mt-2'
        >
          {submitting
            ? 'Please wait...'
            : currentState === 'Login'
              ? 'Sign In'
              : currentState === 'Sign Up'
                ? 'Create Account'
                : forgotStep === 1
                  ? 'Continue'
                  : 'Reset Password'}
        </button>
      </form>
    </div>
  )
}

export default Login
