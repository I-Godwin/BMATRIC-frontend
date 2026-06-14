import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Calendar, MapPin, Clock, Users, ArrowLeft, Share2, Sparkles, Ticket } from 'lucide-react'
import { format } from 'date-fns'
import axios from '../lib/axios'
import { formatPrice } from '../lib/utils'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import RSVPButton from '../components/RSVPButton'

export default function EventDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: event, isLoading } = useQuery({
    queryKey: ['event', id],
    queryFn: async () => {
      const response = await axios.get(`/events/${id}/`)
      return response.data
    },
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Event not found</p>
          <Button onClick={() => navigate('/events')} className="mt-4">
            Back to Events
          </Button>
        </div>
      </div>
    )
  }

  const isPast = new Date(event.event_date) < new Date()
  const attendeeCount = event.attendees?.length || 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Back Button */}
        <button
          onClick={() => navigate('/events')}
          className="flex items-center gap-2 text-gray-600 hover:text-primary mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Events
        </button>

        {/* Banner */}
        {event.banner && (
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-6">
            <img
              src={event.banner}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            {event.is_sponsored && (
              <div className="absolute top-4 left-4">
                <Badge variant="warning" className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Sponsored by {event.sponsor_name}
                </Badge>
              </div>
            )}
          </div>
        )}

        {/* Event Info */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <Badge variant={event.event_type === 'party' ? 'default' : 'outline'} className="mb-3">
                {event.event_type.replace('_', ' ').toUpperCase()}
              </Badge>
              <h1 className="text-3xl font-bold text-secondary">{event.title}</h1>
            </div>
            {!isPast && <RSVPButton eventId={event.id} initialRSVP={event.has_rsvped} />}
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">{format(new Date(event.event_date), 'EEEE, MMMM d, yyyy')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="font-semibold">{format(new Date(event.event_date), 'h:mm a')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-semibold">{event.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Users className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Attendees</p>
                <p className="font-semibold">{attendeeCount} people attending</p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6 p-4 bg-primary/5 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Ticket className="w-5 h-5 text-primary" />
              <span className="font-semibold">Ticket Price</span>
            </div>
            {event.ticket_price > 0 ? (
              <p className="text-2xl font-bold text-primary">{formatPrice(event.ticket_price)}</p>
            ) : (
              <p className="text-green-600 font-semibold">Free Entry</p>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold mb-3">About this event</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          </div>

          {/* Share Button */}
          <div className="mt-6 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => {
                navigator.share?.({
                  title: event.title,
                  text: event.description,
                  url: window.location.href,
                })
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Event
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}