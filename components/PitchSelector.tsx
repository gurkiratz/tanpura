import { ChevronDown } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

interface PitchSelectorProps {
  selectedPitch?: string
  onSelect?: (pitch: string) => void
}

export default function PitchSelector({
  selectedPitch = 'C#',
  onSelect,
}: PitchSelectorProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-2">Pitch</Text>
      <TouchableOpacity className="bg-white border border-gray-300 rounded-lg px-4 py-3 flex-row justify-between items-center">
        <Text className="text-lg font-medium text-classical-brown">
          {selectedPitch}
        </Text>
        <ChevronDown size={20} color="#8B4513" />
      </TouchableOpacity>
    </View>
  )
}
