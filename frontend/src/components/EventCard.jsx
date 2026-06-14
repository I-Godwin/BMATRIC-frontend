import { Link } from 'react-router-dom'
import { Calendar, MapPin, Clock, Users, Sparkles, Ticket } from 'lucide-react'
import { format } from 'date-fns'
import { formatPrice } from '../lib/utils'
import Badge from './ui/Badge'
import Button from './ui/Button'
import RSVPButton from './RSVPButton'

export default function EventCard({ event }) {
  const isSponsored = event.is_sponsored
  const isPast = new Date(event.event_date) < new Date()
  const isToday = format(new Date(event.event_date), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all overflow-hidden">
      {/* Banner */}
      {event.banner && (
        <div className="relative h-48">
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          {isSponsored && (
            <div className="absolute top-3 left-3">
              <Badge variant="warning" className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Sponsored
              </Badge>
            </div>
          )}
        </div>
      )}

      <div className="p-5">
        {/* Event Type Badge */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant={event.event_type === 'party' ? 'default' : 'outline'}>
            {event.event_type.replace('_', ' ').toUpperCase()}
          </Badge>
          {isToday && <Badge variant="success">Today</Badge>}
        </div>

        {/* Title */}
        <Link to={`/events/${event.id}`}>
          <h3 className="text-xl font-bold text-secondary hover:text-primary transition-colors mb-2">
            {event.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(event.event_date), 'EEEE, MMMM d, yyyy')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{format(new Date(event.event_date), 'h:mm a')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>{event.attendees?.length || 0} attending</span>
          </div>
        </div>

        {/* Price & RSVP */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-primary" />
            {event.ticket_price > 0 ? (
              <span className="font-semibold text-primary">{formatPrice(event.ticket_price)}</span>
            ) : (
              <Badge variant="success">Free Entry</Badge>
            )}
          </div>
          
          {!isPast && (
            <RSVPButton eventId={event.id} initialRSVP={event.has_rsvped} />
          )}
        </div>
      </div>
    </div>
  )
}