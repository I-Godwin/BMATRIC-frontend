import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Eye, EyeOff, ArrowRight, Shield, CheckCircle } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card'

export default function CompleteRegistration() {
  const navigate = useNavigate()
  const { tempToken, registrationEmail, setAuth } = useAuthStore()
  const [formData, setFormData] = useState({
    password: '',
    password_confirm: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    message: ''
  })
  
  useEffect(() => {
    if (!tempToken || !registrationEmail) {
      toast.error('Registration session expired. Please start over.')
      navigate('/register')
    }
  }, [tempToken, registrationEmail, navigate])
  
  const checkPasswordStrength = (password) => {
    let score = 0
    let message = ''
    
    if (password.length >= 8) score++
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) score++
    if (password.match(/[0-9]/)) score++
    if (password.match(/[^a-zA-Z0-9]/)) score++
    
    if (score === 0) message = 'Very Weak'
    else if (score === 1) message = 'Weak'
    else if (score === 2) message = 'Fair'
    else if (score === 3) message = 'Good'
    else message = 'Strong'
    
    const color = score <= 1 ? 'red' : score === 2 ? 'yellow' : score === 3 ? 'blue' : 'green'
    
    setPasswordStrength({ score, message, color })
  }
  
  const handlePasswordChange = (e) => {
    const password = e.target.value
    setFormData({ ...formData, password })
    checkPasswordStrength(password)
  }
  
  const validateForm = () => {
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long')
      return false
    }
    
    if (formData.password !== formData.password_confirm) {
      toast.error('Passwords do not match')
      return false
    }
    
    return true
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    
    try {
      const response = await axios.post('/auth/complete-registration/', {
        email: registrationEmail,
        password: formData.password,
        password_confirm: formData.password_confirm
      }, {
        headers: {
          'X-Temp-Token': tempToken
        }
      })
      
      if (response.data.access && response.data.user) {
        setAuth(response.data.access, response.data.refresh, response.data.user)
        toast.success('Registration successful! Welcome to BMATRIC!')
        
        sessionStorage.removeItem('registration_email')
        sessionStorage.removeItem('registration_first_name')
        sessionStorage.removeItem('registration_last_name')
        
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('Completion error:', error)
      toast.error(error.response?.data?.error || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const getStrengthColor = () => {
    switch (passwordStrength.color) {
      case 'red': return 'bg-red-500'
      case 'yellow': return 'bg-yellow-500'
      case 'blue': return 'bg-blue-500'
      case 'green': return 'bg-green-500'
      default: return 'bg-gray-300'
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-secondary">Set Your Password</h1>
          <p className="text-gray-600 mt-2">
            Create a strong password for your account
          </p>
          
          {/* Email badge */}
          {registrationEmail && (
            <div className="mt-3 inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>{registrationEmail}</span>
              {registrationEmail.endsWith('@uniben.edu') && (
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-semibold">
                  Verified UNIBEN Student
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Password Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Create Password</CardTitle>
            <CardDescription>Choose a strong password for your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handlePasswordChange}
                    className="pl-10 pr-12"
                    placeholder="Create a password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex gap-1 flex-1">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded transition-all ${
                              level <= passwordStrength.score
                                ? getStrengthColor()
                                : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`text-xs ml-2 font-medium text-${passwordStrength.color}-600`}>
                        {passwordStrength.message}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Use 8+ chars with letters, numbers & symbols
                    </p>
                  </div>
                )}
              </div>
              
              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.password_confirm}
                    onChange={(e) => setFormData({ ...formData, password_confirm: e.target.value })}
                    className="pl-10 pr-12"
                    placeholder="Confirm your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                {formData.password_confirm && formData.password !== formData.password_confirm && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                )}
              </div>
              
              <Button
                type="submit"
                isLoading={loading}
                disabled={!formData.password || !formData.password_confirm || formData.password !== formData.password_confirm}
                className="w-full"
              >
                Complete Registration
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                By creating an account, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}