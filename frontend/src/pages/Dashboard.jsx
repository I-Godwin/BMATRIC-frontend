import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '../store/authStore'
import axios from '../lib/axios'
import { 
  Users, Calendar, ShoppingBag, Megaphone, 
  TrendingUp, Activity, ArrowRight, 
  Sparkles, MessageCircle, Bell 
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

export default function Dashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState({
    posts: 0,
    events: 0,
    marketplace: 0,
    notifications: 0
  })
  
  // Fetch dashboard stats
  const { data: feedData } = useQuery({
    queryKey: ['feed'],
    queryFn: async () => {
      const response = await axios.get('/feed/posts/')
      return response.data
    },
    enabled: true,
  })
  
  const { data: eventsData } = useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      const response = await axios.get('/events/')
      return response.data
    },
  })
  
  const { data: marketplaceData } = useQuery({
    queryKey: ['marketplace'],
    queryFn: async () => {
      const response = await axios.get('/marketplace/items/')
      return response.data
    },
  })
  
  useEffect(() => {
    if (feedData) {
      setStats(prev => ({ ...prev, posts: feedData.count || 0 }))
    }
    if (eventsData) {
      setStats(prev => ({ ...prev, events: eventsData.count || 0 }))
    }
    if (marketplaceData) {
      setStats(prev => ({ ...prev, marketplace: marketplaceData.count || 0 }))
    }
  }, [feedData, eventsData, marketplaceData])
  
  const quickActions = [
    { title: 'Create Post', icon: Sparkles, path: '/feed', color: 'bg-primary/10 text-primary' },
    { title: 'Browse Events', icon: Calendar, path: '/events', color: 'bg-blue-100 text-blue-600' },
    { title: 'Marketplace', icon: ShoppingBag, path: '/marketplace', color: 'bg-green-100 text-green-600' },
    { title: 'AI Assistant', icon: MessageCircle, path: '#', color: 'bg-purple-100 text-purple-600', onClick: () => document.querySelector('[class*="fixed bottom-6"]')?.click() },
  ]
  
  const upcomingEvents = [
    { title: 'SUG Freshers Party', date: 'Dec 15, 2024', location: 'Amphitheatre' },
    { title: 'Tech Career Fair', date: 'Dec 20, 2024', location: 'New Library' },
    { title: 'Dinner with VC', date: 'Dec 22, 2024', location: 'Senate Building' },
  ]
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-secondary">
                Welcome back, {user?.first_name}! 👋
              </h1>
              <p className="text-gray-600 mt-1">
                Here's what's happening on campus today
              </p>
            </div>
            {user?.is_verified_student && (
              <Badge variant="success" className="text-sm px-3 py-1">
                ✓ Verified UNIBEN Student
              </Badge>
            )}
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <Card className="bg-gradient-to-br from-primary/5 to-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Posts</p>
                    <p className="text-2xl font-bold text-primary">{stats.posts}</p>
                  </div>
                  <Activity className="w-8 h-8 text-primary/50" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Upcoming Events</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.events}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-blue-600/50" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-50 to-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Marketplace Items</p>
                    <p className="text-2xl font-bold text-green-600">{stats.marketplace}</p>
                  </div>
                  <ShoppingBag className="w-8 h-8 text-green-600/50" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-purple-50 to-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Active Users</p>
                    <p className="text-2xl font-bold text-purple-600">40k+</p>
                  </div>
                  <Users className="w-8 h-8 text-purple-600/50" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => action.onClick ? action.onClick() : window.location.href = action.path}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className={`p-2 rounded-lg ${action.color}`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-gray-700 group-hover:text-primary transition-colors">
                  {action.title}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Upcoming Events</span>
                <Link to="/events" className="text-sm text-primary hover:underline">
                  View all →
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} • {event.location}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      RSVP
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* AI Insights */}
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    📊 Based on your activity, you might enjoy:
                  </p>
                  <p className="text-sm font-medium text-primary mt-1">
                    "Tech Career Fair" on Dec 20th
                  </p>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    🔥 Trending in your department:
                  </p>
                  <p className="text-sm font-medium text-primary mt-1">
                    Used textbooks at 40% off
                  </p>
                </div>
                <Button variant="outline" className="w-full">
                  Get Personalized Recommendations
                  <TrendingUp className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Brand Deals */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Featured Brand Deals</h2>
            <Link to="/brand-ads" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all deals
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((_, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="warning" className="mb-2">Sponsored</Badge>
                      <h3 className="font-semibold text-gray-800">MTN Campus Data Bundle</h3>
                      <p className="text-sm text-gray-600 mt-1">50% off for UNIBEN students</p>
                      <Button size="sm" className="mt-3">
                        Claim Deal
                      </Button>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Megaphone className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}