import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, LogIn, Shield, ArrowRight } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card'

export default function Login() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await axios.post('/auth/login/', formData)
      
      if (response.data.access && response.data.user) {
        setAuth(response.data.access, response.data.refresh, response.data.user)
        toast.success(`Welcome back, ${response.data.user.first_name}!`)
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('Login error:', error)
      toast.error(error.response?.data?.error || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }
  
  const isUnibenEmail = formData.email.endsWith('@uniben.edu')
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full animate-fade-in">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <span className="text-2xl font-bold text-primary">BM</span>
          </div>
          <h1 className="text-2xl font-bold text-secondary">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to your BMATRIC account</p>
        </div>
        
        {/* Login Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                {formData.email && isUnibenEmail && (
                  <div className="mt-1 flex items-center gap-1">
                    <Shield className="w-3 h-3 text-green-600" />
                    <span className="text-xs text-green-600">Verified UNIBEN Student</span>
                  </div>
                )}
              </div>
              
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
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 pr-12"
                    placeholder="Enter your password"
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
              </div>
              
              <Button
                type="submit"
                isLoading={loading}
                className="w-full"
              >
                Sign In
                <LogIn className="w-4 h-4" />
              </Button>
            </form>
            
            <div className="mt-6 space-y-3">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">New to BMATRIC?</span>
                </div>
              </div>
              
              <Button
                variant="outline"
                onClick={() => navigate('/register')}
                className="w-full"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Features */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div className="text-xs text-gray-500">
            <div className="font-semibold text-primary">40k+</div>
            <div>Students</div>
          </div>
          <div className="text-xs text-gray-500">
            <div className="font-semibold text-primary">AI-Powered</div>
            <div>Platform</div>
          </div>
          <div className="text-xs text-gray-500">
            <div className="font-semibold text-primary">Safe &</div>
            <div>Secure</div>
          </div>
        </div>
      </div>
    </div>
  )
}