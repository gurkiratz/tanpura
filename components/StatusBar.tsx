import { Circle } from 'lucide-react-native'
import { Text, View } from 'react-native'

interface StatusBarProps {
  pitch?: string
  taal?: string
  tempo?: string
  isPlaying?: boolean
}

export default function StatusBar({
  pitch = 'C#',
  taal = 'Teentaal',
  tempo = '60 BPM',
  isPlaying = false,
}: StatusBarProps) {
  return (
    <View className="bg-gray-100 px-6 py-4 border-t border-gray-200">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Circle
            size={8}
            color={isPlaying ? '#22c55e' : '#6b7280'}
            fill={isPlaying ? '#22c55e' : '#6b7280'}
          />
          <Text className="text-sm text-gray-600 ml-2">
            {isPlaying ? 'Playing:' : 'Ready:'} {pitch}, {taal}
          </Text>
        </View>
        <Text className="text-sm text-gray-500">{tempo}</Text>
      </View>
    </View>
  )
}
