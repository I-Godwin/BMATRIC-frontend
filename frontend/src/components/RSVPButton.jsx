import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Check, Calendar } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'
import Button from './ui/Button'

export default function RSVPButton({ eventId, initialRSVP = false }) {
  const [isRSVPed, setIsRSVPed] = useState(initialRSVP)
  const [isLoading, setIsLoading] = useState(false)
  const queryClient = useQueryClient()

  const handleRSVP = async () => {
    setIsLoading(true)
    try {
      if (isRSVPed) {
        await axios.delete(`/events/${eventId}/rsvp/`)
        toast.success('RSVP cancelled')
      } else {
        await axios.post(`/events/${eventId}/rsvp/`)
        toast.success('You are now attending!')
      }
      setIsRSVPed(!isRSVPed)
      queryClient.invalidateQueries(['events'])
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update RSVP')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant={isRSVPed ? 'outline' : 'default'}
      size="sm"
      onClick={handleRSVP}
      isLoading={isLoading}
    >
      {isRSVPed ? (
        <>
          <Check className="w-4 h-4 mr-1" />
          Attending
        </>
      ) : (
        <>
          <Calendar className="w-4 h-4 mr-1" />
          RSVP
        </>
      )}
    </Button>
  )
}