import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, User, ArrowRight, Shield, CheckCircle } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.first_name || !formData.last_name || !formData.email) {
      toast.error('Please fill in all fields')
      return
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await axios.post('/auth/register/', formData)
      if (response.data.email) {
        sessionStorage.setItem('registration_email', response.data.email)
        sessionStorage.setItem('registration_first_name', formData.first_name)
        sessionStorage.setItem('registration_last_name', formData.last_name)
        navigate('/verify-code', { 
          state: { 
            email: response.data.email,
            first_name: formData.first_name,
            last_name: formData.last_name
          }
        })
        toast.success('Verification code sent to your email!')
      }
    } catch (error) {
      console.error('Registration error:', error)
      toast.error(error.response?.data?.email?.[0] || error.response?.data?.error || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const isUnibenEmail = formData.email.endsWith('@uniben.edu')
  const emailDomain = formData.email.split('@')[1]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full animate-fade-in">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <span className="text-2xl font-bold text-primary">BM</span>
          </div>
          <h1 className="text-2xl font-bold text-secondary">Create Account</h1>
          <p className="text-gray-600 mt-2">Join 40,000+ students on BMATRIC</p>
        </div>
        
        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Register</CardTitle>
            <CardDescription>Enter your details to create an account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    value={formData.first_name}
                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                    className="pl-10"
                    placeholder="Enter your first name"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                    className="pl-10"
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>
              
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
                
                {/* Email domain indicator */}
                {formData.email && emailDomain && (
                  <div className="mt-2 flex items-center gap-2">
                    {isUnibenEmail ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-xs text-green-600">
                          ✓ UNIBEN email detected — You'll get a Verified Student Badge!
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-500">
                        Note: Use @uniben.edu to get the Verified Student Badge
                      </span>
                    )}
                  </div>
                )}
              </div>
              
              <Button
                type="submit"
                isLoading={loading}
                className="w-full"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-primary font-semibold hover:underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Trust Badges */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
            <span>✓ 40,000+ Students</span>
            <span>✓ AI-Powered</span>
            <span>✓ Safe Marketplace</span>
          </div>
        </div>
      </div>
    </div>
  )
}