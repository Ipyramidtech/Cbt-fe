"use client"

import { useState, useEffect, useCallback, useRef } from "react"

interface UseExamTimerProps {
  totalDurationSeconds: number
  startTime: number
  onTimeExpired: () => void
  isSubmitted: boolean
}

export function useExamTimer({ totalDurationSeconds, startTime, onTimeExpired, isSubmitted }: UseExamTimerProps) {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000)
    const remaining = totalDurationSeconds - elapsed
    return remaining > 0 ? remaining : 0
  })

  const expiredRef = useRef(false)

  useEffect(() => {
    if (isSubmitted) return

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000)
      const remaining = totalDurationSeconds - elapsed

      if (remaining <= 0) {
        setSecondsRemaining(0)
        clearInterval(interval)
        if (!expiredRef.current) {
          expiredRef.current = true
          onTimeExpired()
        }
      } else {
        setSecondsRemaining(remaining)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [totalDurationSeconds, startTime, onTimeExpired, isSubmitted])

  // Format helper (HH:MM:SS or MM:SS)
  const formatTime = useCallback((totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600)
    const mins = Math.floor((totalSecs % 3600) / 60)
    const secs = totalSecs % 60

    const pad = (n: number) => n.toString().padStart(2, "0")

    if (hrs > 0) {
      return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
    }
    return `${pad(mins)}:${pad(secs)}`
  }, [])

  const formattedTime = formatTime(secondsRemaining)
  const isWarning = secondsRemaining <= 300 && secondsRemaining > 60 // Under 5 mins
  const isCritical = secondsRemaining <= 60 // Under 1 min

  return {
    secondsRemaining,
    formattedTime,
    isWarning,
    isCritical,
    isExpired: secondsRemaining === 0,
  }
}
