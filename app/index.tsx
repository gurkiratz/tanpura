import ErrorDisplay from '@/components/ErrorDisplay'
import PlaybackControls from '@/components/PlaybackControls'
import SelectorsSection from '@/components/SelectorsSection'
import StatusBar from '@/components/StatusBar'
import { useAudioMode } from '@/hooks/useAudioMode'
import { useTanpuraPlayer } from '@/hooks/useAudioPlayer'
import { useBackgroundAudio } from '@/hooks/useBackgroundAudio'
import { useState } from 'react'
import { View } from 'react-native'

export default function Index() {
  // Configure audio mode for background playback
  useAudioMode()

  // Audio player hook
  const { state: audioState, controls: audioControls } = useTanpuraPlayer()

  // Background audio testing
  const { state: backgroundState, controls: backgroundControls } =
    useBackgroundAudio()

  // UI state
  const [selectedPitch, setSelectedPitch] = useState('C#')
  const [selectedTaal, setSelectedTaal] = useState('Teentaal')
  const [selectedTempo, setSelectedTempo] = useState('60 BPM')
  const [tablaVolume, setTablaVolume] = useState(50)

  const handlePlayPause = async () => {
    if (audioState.isPlaying) {
      await audioControls.pause()
    } else {
      await audioControls.play()
    }
  }

  const handleVolumeChange = (volume: number) => {
    audioControls.setVolume(volume)
  }

  const handleErrorDismiss = () => {
    // In a real app, you might want to clear the error in the audio service
    // For now, errors will automatically clear when new actions are taken
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* <Header /> */}

      <ErrorDisplay error={audioState.error} onDismiss={handleErrorDismiss} />

      <View className="flex-1">
        <SelectorsSection
          selectedPitch={selectedPitch}
          selectedTaal={selectedTaal}
          selectedTempo={selectedTempo}
          onPitchSelect={setSelectedPitch}
          onTaalSelect={setSelectedTaal}
          onTempoSelect={setSelectedTempo}
        />

        <PlaybackControls
          isPlaying={audioState.isPlaying}
          isLoading={audioState.isLoading}
          tanpuraVolume={audioState.volume}
          tablaVolume={tablaVolume}
          onPlayPause={handlePlayPause}
          onTanpuraVolumeChange={handleVolumeChange}
          onTablaVolumeChange={setTablaVolume}
        />
      </View>

      <StatusBar
        pitch={selectedPitch}
        taal={selectedTaal}
        tempo={selectedTempo}
        isPlaying={audioState.isPlaying}
      />
    </View>
  )
}
