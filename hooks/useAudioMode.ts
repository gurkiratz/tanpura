import { setAudioModeAsync } from 'expo-audio'
import { useEffect } from 'react'

/**
 * Hook to configure audio mode for background playback
 * This ensures the tanpura can continue playing when the app is backgrounded
 */
export function useAudioMode() {
  useEffect(() => {
    const configureAudioMode = async () => {
      try {
        await setAudioModeAsync({
          // Allow audio to play in background
          playsInSilentMode: true,
          // Enable background playback
          shouldPlayInBackground: true,
          // Allow recording if needed (for future features)
          allowsRecording: false,
        })
        console.log('Audio mode configured for background playback')
      } catch (error) {
        console.error('Failed to configure audio mode:', error)
      }
    }

    configureAudioMode()
  }, [])
}
