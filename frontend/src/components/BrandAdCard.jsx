import { ExternalLink, Clock, TrendingUp, Users } from 'lucide-react'
import { format } from 'date-fns'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { Card } from './ui/Card'

export default function BrandAdCard({ ad }) {
  const isActive = new Date(ad.end_date) > new Date()
  const daysLeft = Math.ceil((new Date(ad.end_date) - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      {/* Banner */}
      <div className="relative h-48">
        <img
          src={ad.banner}
          alt={ad.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <Badge variant={isActive ? 'success' : 'default'}>
            {isActive ? 'Active' : 'Expired'}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        {/* Brand & Title */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {ad.brand?.logo && (
                <img src={ad.brand.logo} alt={ad.brand.name} className="w-6 h-6 rounded" />
              )}
              <span className="text-sm text-gray-500">{ad.brand?.name}</span>
            </div>
            <h3 className="text-xl font-bold text-secondary">{ad.title}</h3>
          </div>
          {ad.predicted_ctr && (
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>CTR: {(ad.predicted_ctr * 100).toFixed(1)}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4">{ad.description}</p>

        {/* Timeline */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>Ends in {daysLeft} days</span>
          </div>
          {ad.target_department && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>Target: {ad.target_department}</span>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <Button
          className="w-full"
          onClick={() => window.open(ad.cta_link, '_blank')}
        >
          {ad.cta_text}
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </Card>
  )
}