import { setAudioModeAsync } from 'expo-audio'
import { useEffect, useState } from 'react'
import { AppState, AppStateStatus } from 'react-native'

interface BackgroundAudioState {
  isInBackground: boolean
  canPlayInBackground: boolean
  audioSessionActive: boolean
}

interface BackgroundAudioControls {
  testBackgroundPlayback: () => Promise<boolean>
  handleAppStateChange: (nextAppState: AppStateStatus) => void
  configureBackgroundAudio: () => Promise<void>
}

export function useBackgroundAudio(): {
  state: BackgroundAudioState
  controls: BackgroundAudioControls
} {
  const [state, setState] = useState<BackgroundAudioState>({
    isInBackground: false,
    canPlayInBackground: false,
    audioSessionActive: false,
  })

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    )

    // Initialize background audio configuration
    configureBackgroundAudio()

    return () => subscription?.remove()
  }, [])

  const configureBackgroundAudio = async (): Promise<void> => {
    try {
      await setAudioModeAsync({
        // Allow audio to play in background
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: 'duckOthers',
        allowsRecording: false,
      })

      setState((prev) => ({
        ...prev,
        canPlayInBackground: true,
        audioSessionActive: true,
      }))

      console.log('✅ Background audio configured successfully')
    } catch (error) {
      console.error('❌ Failed to configure background audio:', error)
      setState((prev) => ({
        ...prev,
        canPlayInBackground: false,
        audioSessionActive: false,
      }))
    }
  }

  const handleAppStateChange = (nextAppState: AppStateStatus): void => {
    const isInBackground =
      nextAppState === 'background' || nextAppState === 'inactive'

    setState((prev) => ({ ...prev, isInBackground }))

    if (isInBackground) {
      console.log('📱 App entered background - audio should continue')
    } else {
      console.log('📱 App entered foreground')
    }
  }

  const testBackgroundPlayback = async (): Promise<boolean> => {
    try {
      // Test if audio session is properly configured
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
      })

      console.log('🧪 Background playback test: PASSED')
      return true
    } catch (error) {
      console.error('🧪 Background playback test: FAILED', error)
      return false
    }
  }

  const controls: BackgroundAudioControls = {
    testBackgroundPlayback,
    handleAppStateChange,
    configureBackgroundAudio,
  }

  return { state, controls }
}
