import { View } from 'react-native'
import PlayPauseButton from './PlayPauseButton'
import VolumeSliders from './VolumeSliders'

interface PlaybackControlsProps {
  isPlaying?: boolean
  isLoading?: boolean
  tanpuraVolume?: number
  tablaVolume?: number
  onPlayPause?: () => void
  onTanpuraVolumeChange?: (volume: number) => void
  onTablaVolumeChange?: (volume: number) => void
}

export default function PlaybackControls({
  isPlaying,
  isLoading,
  tanpuraVolume,
  tablaVolume,
  onPlayPause,
  onTanpuraVolumeChange,
  onTablaVolumeChange,
}: PlaybackControlsProps) {
  return (
    <View className="px-6 py-4">
      <PlayPauseButton
        isPlaying={isPlaying}
        isLoading={isLoading}
        onPress={onPlayPause}
      />
      <VolumeSliders
        tanpuraVolume={tanpuraVolume}
        tablaVolume={tablaVolume}
        onTanpuraVolumeChange={onTanpuraVolumeChange}
        onTablaVolumeChange={onTablaVolumeChange}
      />
    </View>
  )
}
