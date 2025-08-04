import * as Haptics from 'expo-haptics'
import { Pause, Play } from 'lucide-react-native'
import { TouchableOpacity } from 'react-native'

interface PlayPauseButtonProps {
  isPlaying?: boolean
  onPress?: () => void
}

export default function PlayPauseButton({
  isPlaying = false,
  onPress,
}: PlayPauseButtonProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    onPress?.()
  }

  return (
    <TouchableOpacity
      className="w-20 h-20 bg-classical-maroon rounded-full items-center justify-center mb-6 self-center shadow-lg"
      onPress={handlePress}
      activeOpacity={0.8}
    >
      {isPlaying ? (
        <Pause size={32} color="white" fill="white" />
      ) : (
        <Play size={32} color="white" fill="white" style={{ marginLeft: 4 }} />
      )}
    </TouchableOpacity>
  )
}
