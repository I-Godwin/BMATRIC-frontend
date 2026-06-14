import { Link } from 'react-router-dom'
import { Sparkles, Shield, Zap, Users, Calendar, ShoppingBag, MessageCircle, Award, TrendingUp, ChevronRight, Star, CheckCircle } from 'lucide-react'
import Button from '../components/ui/Button'

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">AI-Powered Campus Hub</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-secondary mb-6 animate-fade-in">
              BMATRIC -{' '}
              <span className="text-primary relative">
                The Student Hub
                <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6">
                  <path d="M0 3 L200 3" stroke="#C8102E" strokeWidth="2" strokeDasharray="4 4"/>
                </svg>
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in">
              The AI-powered digital hub for Nigerian university students. 
              Starting with UNIBEN, built for every campus.
            </p>
            
            <div className="flex gap-4 justify-center animate-fade-in">
              <Link to="/register">
                <Button size="lg" className="group">
                  Join UNIBEN Beta
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
            
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Free for students</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-primary" />
                <span>AI-powered safety</span>
              </div>
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span>Fast on 2G</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* What is BMATRIC */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="text-3xl font-bold mb-4">What is BMATRIC?</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              BMATRIC is the first AI-powered digital infrastructure built by Nigerian students, 
              for Nigerian students. We're solving the fragmentation of campus life across WhatsApp, 
              Instagram, and paper flyers.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our platform uses artificial intelligence to organize campus noise, verify transactions, 
              and personalize your experience — making campus life smarter, safer, and faster.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="font-semibold">100% Free for Verified Students</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-semibold">AI-Powered Everything</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">Our Mission</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Connect, empower, and protect Nigerian university students with one trusted, 
              AI-powered hub for campus life.
            </p>
            
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">Our Vision</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Become the default digital infrastructure for every university campus in Africa by 2030.
            </p>
            
            <div className="bg-primary/5 rounded-lg p-4 mt-4">
              <p className="text-sm text-primary font-semibold mb-1">The "B" in BMATRIC</p>
              <p className="text-gray-600 text-sm">
                Beyond. Built by Students. This isn't a corporate app — it was built by students 
                who live the problem daily.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Everything You Need, Powered by AI</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              6 core features enhanced with artificial intelligence to make your campus life smarter
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Smart Campus Feed", desc: "AI-moderated posts with auto-tagging. No spam, no scams." },
              { icon: Calendar, title: "AI Event Discovery", desc: "Personalized event recommendations based on your interests." },
              { icon: ShoppingBag, title: "Safe Marketplace", desc: "AI fraud detection and fair price suggestions." },
              { icon: MessageCircle, title: "AI Campus Assistant", desc: "24/7 chatbot that knows everything about campus." },
              { icon: Shield, title: "Verified Student Badge", desc: "@uniben.edu verification builds trust." },
              { icon: TrendingUp, title: "Brand Intelligence", desc: "AI analytics for brands: CTR predictions and insights." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs text-primary">
                  <Sparkles className="w-3 h-3" />
                  <span>AI-Powered</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Verified Student Explainer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-6">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Verified Student System</span>
          </div>
          <h3 className="text-2xl font-bold mb-4">Trust Through Verification</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Use your <span className="font-semibold text-primary">@uniben.edu</span> email to get the Verified Student Badge. 
            This builds trust across the entire platform — you know who's really a student.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Verified students get priority in marketplace</span>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Smarter Campus Life?</h2>
          <p className="text-white/90 mb-8">Join the waitlist for UNIBEN Beta launch</p>
          <Link to="/register">
            <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
              Get Started Free
              <Star className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <span className="text-2xl font-bold text-primary">BMATRIC</span>
          </div>
          <p className="text-gray-400 mb-4">
            🚀 Launching with UNIBEN • Join waitlist for your school
          </p>
          <button className="bg-primary/20 text-white px-6 py-2 rounded-lg hover:bg-primary/30 transition-colors">
            Request Your University
          </button>
          <p className="text-sm text-gray-500 mt-6">
            © 2024 BMATRIC. Built by Students, for Students.
          </p>
        </div>
      </footer>
    </div>
  )
}