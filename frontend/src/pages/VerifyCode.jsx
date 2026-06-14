import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Shield, ArrowRight, Clock, Mail } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import Button from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card'

export default function VerifyCode() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setTempToken } = useAuthStore()
  const [code, setCode] = useState(['', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState(600)
  const [email, setEmail] = useState('')
  
  useEffect(() => {
    const stateEmail = location.state?.email
    const sessionEmail = sessionStorage.getItem('registration_email')
    
    if (stateEmail) {
      setEmail(stateEmail)
    } else if (sessionEmail) {
      setEmail(sessionEmail)
    } else {
      toast.error('Registration session expired. Please start over.')
      navigate('/register')
    }
  }, [location, navigate])
  
  useEffect(() => {
    if (timeLeft <= 0) return
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    
    return () => clearInterval(timer)
  }, [timeLeft])
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }
  
  const handleCodeChange = (index, value) => {
    if (value.length > 1) return
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)
    
    if (value && index < 3) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
    
    if (index === 3 && value && newCode.every(digit => digit !== '')) {
      handleSubmit(newCode.join(''))
    }
  }
  
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      if (prevInput) prevInput.focus()
    }
  }
  
  const handleSubmit = async (verificationCode) => {
    if (!verificationCode) {
      verificationCode = code.join('')
    }
    
    if (verificationCode.length !== 4) {
      toast.error('Please enter the 4-digit verification code')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await axios.post('/auth/verify-code/', {
        email: email,
        code: verificationCode
      })
      
      if (response.data.temp_token) {
        setTempToken(response.data.temp_token, email, {
          first_name: sessionStorage.getItem('registration_first_name'),
          last_name: sessionStorage.getItem('registration_last_name')
        })
        toast.success('Code verified! Please set your password.')
        navigate('/complete-registration')
      }
    } catch (error) {
      console.error('Verification error:', error)
      toast.error(error.response?.data?.error || 'Invalid verification code. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const handleResendCode = async () => {
    setResendLoading(true)
    
    try {
      const firstName = sessionStorage.getItem('registration_first_name') || ''
      const lastName = sessionStorage.getItem('registration_last_name') || ''
      
      const response = await axios.post('/auth/register/', {
        email: email,
        first_name: firstName,
        last_name: lastName
      })
      
      if (response.data.message) {
        toast.success('New verification code sent!')
        setTimeLeft(600)
        setCode(['', '', '', ''])
        document.getElementById('code-0')?.focus()
      }
    } catch (error) {
      console.error('Resend error:', error)
      toast.error('Failed to resend code. Please try again.')
    } finally {
      setResendLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-secondary">Verify Your Email</h1>
          <p className="text-gray-600 mt-2">
            We've sent a 4-digit verification code to
          </p>
          <p className="text-primary font-semibold mt-1 flex items-center justify-center gap-1">
            <Mail className="w-4 h-4" />
            {email}
          </p>
        </div>
        
        {/* Verification Card */}
        <Card>
          <CardHeader>
            <CardTitle>Enter Verification Code</CardTitle>
            <CardDescription>Check your email for the 4-digit code</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4" />
                <span>Code expires in: {formatTime(timeLeft)}</span>
              </div>
            </div>
            
            {/* Code Input */}
            <div className="flex justify-center gap-3 mb-8">
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleCodeChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  autoFocus={index === 0}
                />
              ))}
            </div>
            
            <Button
              onClick={() => handleSubmit()}
              isLoading={loading}
              disabled={code.some(digit => !digit)}
              className="w-full"
            >
              Verify & Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Didn't receive the code?{' '}
                <button
                  onClick={handleResendCode}
                  disabled={resendLoading || timeLeft > 570}
                  className="text-primary font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {resendLoading ? 'Sending...' : 'Resend Code'}
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Help Text */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>Check your spam folder if you don't see the email in your inbox</p>
          <button
            onClick={() => navigate('/register')}
            className="mt-2 text-primary hover:underline"
          >
            ← Back to registration
          </button>
        </div>
      </div>
    </div>
  )
}