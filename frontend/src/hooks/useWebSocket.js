import { useEffect, useRef, useState } from 'react'
import { useAuthStore } from '../store/authStore'

export function useWebSocket() {
  const [messages, setMessages] = useState([])
  const [isConnected, setIsConnected] = useState(false)
  const wsRef = useRef(null)
  const { accessToken } = useAuthStore()

  useEffect(() => {
    if (!accessToken) return

    const wsUrl = `${import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws'}/notifications/?token=${accessToken}`
    wsRef.current = new WebSocket(wsUrl)

    wsRef.current.onopen = () => {
      console.log('WebSocket connected')
      setIsConnected(true)
    }

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setMessages(prev => [data, ...prev])
    }

    wsRef.current.onclose = () => {
      console.log('WebSocket disconnected')
      setIsConnected(false)
    }

    wsRef.current.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [accessToken])

  const sendMessage = (message) => {
    if (wsRef.current && isConnected) {
      wsRef.current.send(JSON.stringify(message))
    }
  }

  return { messages, isConnected, sendMessage }
}