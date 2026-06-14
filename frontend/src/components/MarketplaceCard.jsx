import { useState } from 'react'
import { MapPin, DollarSign, MessageCircle, AlertCircle, Eye, Heart } from 'lucide-react'
import { formatPrice } from '../lib/utils'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { Card } from './ui/Card'

export default function MarketplaceCard({ item }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = item.images || []

  const handleContact = () => {
    const phoneNumber = item.seller?.phone || '2348023456789'
    const message = `Hi! I'm interested in your ${item.title} on BMATRIC`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <Card className="hover:shadow-lg transition-all">
      {/* Image Gallery */}
      {images.length > 0 ? (
        <div className="relative h-48 bg-gray-100">
          <img
            src={images[currentImageIndex]}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          {images.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              {currentImageIndex + 1}/{images.length}
            </div>
          )}
        </div>
      ) : (
        <div className="h-48 bg-gray-100 flex items-center justify-center">
          <Eye className="w-12 h-12 text-gray-400" />
        </div>
      )}

      <div className="p-4">
        {/* Title & Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
          <span className="font-bold text-primary">{formatPrice(item.price)}</span>
        </div>

        {/* AI Suggestions */}
        {item.suggested_price && item.suggested_price < item.price && (
          <div className="flex items-center gap-1 mb-2 text-xs text-orange-600">
            <AlertCircle className="w-3 h-3" />
            <span>AI suggests ₦{item.suggested_price}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{item.description}</p>

        {/* Category & Condition */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="outline">{item.category}</Badge>
          {item.is_flagged && (
            <Badge variant="error" className="flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Review Price
            </Badge>
          )}
        </div>

        {/* Seller Info */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <span>Sold by {item.seller?.first_name}</span>
              {item.seller?.is_verified_student && (
                <Badge variant="success" className="text-xs">✓</Badge>
              )}
            </div>
          </div>
          
          <Button size="sm" onClick={handleContact}>
            <MessageCircle className="w-4 h-4 mr-1" />
            Contact
          </Button>
        </div>
      </div>
    </Card>
  )
}