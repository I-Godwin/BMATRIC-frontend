import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Calendar as CalendarIcon, List, MapPin, Clock, Filter, Sparkles } from 'lucide-react'
import { format } from 'date-fns'
import axios from '../lib/axios'
import EventCard from '../components/EventCard'
import Button from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import Badge from '../components/ui/Badge'

export default function Events() {
  const [view, setView] = useState('list')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedDate, setSelectedDate] = useState(null)

  const eventTypes = [
    { value: 'all', label: 'All Events' },
    { value: 'student_event', label: 'Student Events' },
    { value: 'party', label: 'Parties' },
    { value: 'dinner', label: 'Dinners' },
    { value: 'brand_ad', label: 'Brand Deals' },
  ]

  const { data, isLoading } = useQuery({
    queryKey: ['events', selectedType, selectedDate],
    queryFn: async () => {
      const params = {}
      if (selectedType !== 'all') params.type = selectedType
      if (selectedDate) params.date = selectedDate
      const response = await axios.get('/events/', { params })
      return response.data
    },
  })

  const events = data?.results || []

  // Group events by date for calendar view
  const groupedEvents = events.reduce((acc, event) => {
    const date = format(new Date(event.event_date), 'yyyy-MM-dd')
    if (!acc[date]) acc[date] = []
    acc[date].push(event)
    return acc
  }, {})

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
          <h1 className="text-2xl font-bold text-secondary">Events</h1>
          <p className="text-gray-600 text-sm">Discover events happening on campus</p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('list')}
          >
            <List className="w-4 h-4 mr-2" />
            List View
          </Button>
          <Button
            variant={view === 'calendar' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('calendar')}
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            Calendar View
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-gray-700">Filter by Type</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {eventTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedType === type.value
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        {events.length > 0 && (
          <div className="mb-6 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Recommended for You</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {events.slice(0, 2).map((event) => (
                <div key={event.id} className="flex items-center gap-3 text-sm">
                  <Badge variant="default">AI Pick</Badge>
                  <span>{event.title}</span>
                  <span className="text-gray-500 text-xs">
                    {format(new Date(event.event_date), 'MMM d')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events Display */}
        {view === 'list' ? (
          <div className="space-y-4">
            {events.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-gray-500">No events found</p>
              </Card>
            ) : (
              events.map((event) => <EventCard key={event.id} event={event} />)
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedEvents).map(([date, dayEvents]) => (
              <Card key={date} className="overflow-hidden">
                <div className="bg-primary/5 p-4 border-b">
                  <h3 className="font-semibold text-lg">
                    {format(new Date(date), 'EEEE, MMMM d, yyyy')}
                  </h3>
                </div>
                <div className="divide-y">
                  {dayEvents.map((event) => (
                    <div key={event.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold">{event.title}</h4>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{format(new Date(event.event_date), 'h:mm a')}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>
                        {event.ticket_price > 0 ? (
                          <Badge variant="default">₦{event.ticket_price}</Badge>
                        ) : (
                          <Badge variant="success">Free</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}