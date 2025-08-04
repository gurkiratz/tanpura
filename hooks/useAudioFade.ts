import { useRef } from 'react'

interface FadeOptions {
  duration?: number // Duration in milliseconds
  startVolume?: number // Starting volume (0-1)
  endVolume?: number // Ending volume (0-1)
  onComplete?: () => void
}

export function useAudioFade() {
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fadeVolume = (
    audioPlayer: any,
    options: FadeOptions
  ): Promise<void> => {
    return new Promise((resolve) => {
      const {
        duration = 1000,
        startVolume = 0,
        endVolume = 1,
        onComplete,
      } = options

      // Clear any existing fade
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current)
      }

      const steps = 50 // Number of volume steps
      const stepDuration = duration / steps
      const volumeStep = (endVolume - startVolume) / steps
      let currentStep = 0

      // Set initial volume
      audioPlayer.volume = startVolume

      fadeIntervalRef.current = setInterval(() => {
        currentStep++
        const newVolume = startVolume + volumeStep * currentStep

        audioPlayer.volume = Math.max(0, Math.min(1, newVolume))

        if (currentStep >= steps) {
          if (fadeIntervalRef.current) {
            clearInterval(fadeIntervalRef.current)
            fadeIntervalRef.current = null
          }

          // Ensure final volume is exactly what was requested
          audioPlayer.volume = endVolume

          onComplete?.()
          resolve()
        }
      }, stepDuration)
    })
  }

  const fadeIn = (
    audioPlayer: any,
    targetVolume: number = 1,
    duration: number = 1000
  ): Promise<void> => {
    return fadeVolume(audioPlayer, {
      startVolume: 0,
      endVolume: targetVolume,
      duration,
    })
  }

  const fadeOut = (
    audioPlayer: any,
    duration: number = 1000
  ): Promise<void> => {
    return fadeVolume(audioPlayer, {
      startVolume: audioPlayer.volume || 1,
      endVolume: 0,
      duration,
    })
  }

  const crossFade = (
    fromPlayer: any,
    toPlayer: any,
    duration: number = 1500
  ): Promise<void> => {
    return Promise.all([
      fadeOut(fromPlayer, duration),
      fadeIn(toPlayer, toPlayer.volume || 1, duration),
    ]).then(() => {})
  }

  const stopFade = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current)
      fadeIntervalRef.current = null
    }
  }

  return {
    fadeIn,
    fadeOut,
    crossFade,
    fadeVolume,
    stopFade,
  }
}
