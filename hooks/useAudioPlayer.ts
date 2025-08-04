import { AudioSource, useAudioPlayer } from 'expo-audio'
import { useEffect, useState } from 'react'

// Audio source for the C# tanpura file
const TANPURA_AUDIO: AudioSource = require('@/assets/audios/tanpura/C# Tanpura.mp3')

interface AudioPlayerState {
  isPlaying: boolean
  isLoading: boolean
  error: string | null
  volume: number
  duration: number
  position: number
}

interface AudioPlayerControls {
  play: () => Promise<void>
  pause: () => Promise<void>
  stop: () => Promise<void>
  setVolume: (volume: number) => void
  seekTo: (position: number) => Promise<void>
}

interface UseAudioPlayerReturn {
  state: AudioPlayerState
  controls: AudioPlayerControls
}

export function useTanpuraPlayer(): UseAudioPlayerReturn {
  const player = useAudioPlayer(TANPURA_AUDIO)

  const [state, setState] = useState<AudioPlayerState>({
    isPlaying: false,
    isLoading: false,
    error: null,
    volume: 0.7, // Default 70%
    duration: 0,
    position: 0,
  })

  // Set up audio session for background playback
  useEffect(() => {
    const setupAudio = async () => {
      try {
        setState((prev) => ({ ...prev, isLoading: true, error: null }))

        // Set initial volume
        player.volume = state.volume

        setState((prev) => ({ ...prev, isLoading: false }))
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error:
            error instanceof Error ? error.message : 'Failed to setup audio',
        }))
      }
    }

    setupAudio()
  }, [])

  // Listen to playback status updates
  useEffect(() => {
    // For now, we'll manage playing state manually until we can verify the exact API
    // The exact properties of AudioStatus may differ from documentation
  }, [player])

  const controls: AudioPlayerControls = {
    play: async () => {
      try {
        setState((prev) => ({ ...prev, error: null, isPlaying: true }))
        player.play()
      } catch (error) {
        setState((prev) => ({
          ...prev,
          error:
            error instanceof Error ? error.message : 'Failed to play audio',
          isPlaying: false,
        }))
      }
    },

    pause: async () => {
      try {
        setState((prev) => ({ ...prev, error: null, isPlaying: false }))
        player.pause()
      } catch (error) {
        setState((prev) => ({
          ...prev,
          error:
            error instanceof Error ? error.message : 'Failed to pause audio',
        }))
      }
    },

    stop: async () => {
      try {
        setState((prev) => ({ ...prev, error: null, isPlaying: false }))
        player.pause()
        await player.seekTo(0)
      } catch (error) {
        setState((prev) => ({
          ...prev,
          error:
            error instanceof Error ? error.message : 'Failed to stop audio',
          isPlaying: false,
        }))
      }
    },

    setVolume: (volume: number) => {
      const clampedVolume = Math.max(0, Math.min(1, volume / 100)) // Convert percentage to 0-1
      player.volume = clampedVolume
      setState((prev) => ({ ...prev, volume: volume }))
    },

    seekTo: async (position: number) => {
      try {
        await player.seekTo(position)
      } catch (error) {
        setState((prev) => ({
          ...prev,
          error: error instanceof Error ? error.message : 'Failed to seek',
        }))
      }
    },
  }

  return {
    state,
    controls,
  }
}
