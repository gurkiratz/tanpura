import { ChevronDown } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

interface TempoSelectorProps {
  selectedTempo?: string
  onSelect?: (tempo: string) => void
}

export default function TempoSelector({
  selectedTempo = '60 BPM',
  onSelect,
}: TempoSelectorProps) {
  return (
    <View className="mb-6">
      <Text className="text-sm font-medium text-gray-700 mb-2">Tempo</Text>
      <TouchableOpacity className="bg-white border border-gray-300 rounded-lg px-4 py-3 flex-row justify-between items-center">
        <Text className="text-lg font-medium text-classical-brown">
          {selectedTempo}
        </Text>
        <ChevronDown size={20} color="#8B4513" />
      </TouchableOpacity>
    </View>
  )
}
