import { useQuery } from '@tanstack/react-query'
import { Megaphone, TrendingUp, Clock, Sparkles } from 'lucide-react'
import axios from '../lib/axios'
import BrandAdCard from '../components/BrandAdCard'
import Button from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import Badge from '../components/ui/Badge'

export default function BrandAds() {
  const { data, isLoading } = useQuery({
    queryKey: ['brand-ads'],
    queryFn: async () => {
      const response = await axios.get('/brands/ads/')
      return response.data
    },
  })

  const ads = data?.results || []

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-secondary">Brand Deals</h1>
          <p className="text-gray-600 text-sm">Exclusive offers and sponsored events for students</p>
        </div>

        {/* Featured Brand Deal */}
        {ads.length > 0 && (
          <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <Badge variant="warning">Featured Deal</Badge>
            </div>
            <h2 className="text-2xl font-bold mb-2">Limited Time Offer!</h2>
            <p className="text-gray-700 mb-4">
              Get exclusive student discounts from our brand partners
            </p>
            <Button>View All Deals</Button>
          </div>
        )}

        {/* Ads Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {ads.map((ad) => (
            <BrandAdCard key={ad.id} ad={ad} />
          ))}
        </div>

        {ads.length === 0 && (
          <Card className="p-12 text-center">
            <Megaphone className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No brand deals available at the moment</p>
            <p className="text-sm text-gray-400 mt-2">Check back soon for exclusive offers!</p>
          </Card>
        )}

        {/* Brand Analytics CTA for Brand Admins */}
        {localStorage.getItem('userRole') === 'brand_admin' && (
          <div className="mt-8 p-4 bg-primary/5 rounded-xl">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-semibold">Brand Analytics Dashboard</h3>
                <p className="text-sm text-gray-600">Get AI-powered insights for your campaigns</p>
              </div>
              <Button onClick={() => window.location.href = '/brand-analytics'}>
                <TrendingUp className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}