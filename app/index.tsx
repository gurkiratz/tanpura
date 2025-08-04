import Header from '@/components/Header'
import PlaybackControls from '@/components/PlaybackControls'
import SelectorsSection from '@/components/SelectorsSection'
import StatusBar from '@/components/StatusBar'
import { useState } from 'react'
import { View } from 'react-native'

export default function Index() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedPitch, setSelectedPitch] = useState('C#')
  const [selectedTaal, setSelectedTaal] = useState('Teentaal')
  const [selectedTempo, setSelectedTempo] = useState('60 BPM')
  const [tanpuraVolume, setTanpuraVolume] = useState(70)
  const [tablaVolume, setTablaVolume] = useState(50)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <View className="flex-1 bg-gray-50">
      <Header />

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
          isPlaying={isPlaying}
          tanpuraVolume={tanpuraVolume}
          tablaVolume={tablaVolume}
          onPlayPause={handlePlayPause}
          onTanpuraVolumeChange={setTanpuraVolume}
          onTablaVolumeChange={setTablaVolume}
        />
      </View>

      <StatusBar
        pitch={selectedPitch}
        taal={selectedTaal}
        tempo={selectedTempo}
        isPlaying={isPlaying}
      />
    </View>
  )
}
