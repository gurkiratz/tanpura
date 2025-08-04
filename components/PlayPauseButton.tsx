import * as Haptics from 'expo-haptics'
import { Pause, Play } from 'lucide-react-native'
import { ActivityIndicator, TouchableOpacity } from 'react-native'

interface PlayPauseButtonProps {
  isPlaying?: boolean
  isLoading?: boolean
  onPress?: () => void
}

export default function PlayPauseButton({
  isPlaying = false,
  isLoading = false,
  onPress,
}: PlayPauseButtonProps) {
  const handlePress = () => {
    if (isLoading) return
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    onPress?.()
  }

  return (
    <TouchableOpacity
      className={`w-20 h-20 rounded-full items-center justify-center mb-6 self-center shadow-lg ${
        isLoading ? 'bg-gray-400' : 'bg-classical-maroon'
      }`}
      onPress={handlePress}
      activeOpacity={isLoading ? 1 : 0.8}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator size="large" color="white" />
      ) : isPlaying ? (
        <Pause size={32} color="white" fill="white" />
      ) : (
        <Play size={32} color="white" fill="white" style={{ marginLeft: 4 }} />
      )}
    </TouchableOpacity>
  )
}
