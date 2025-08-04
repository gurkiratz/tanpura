import { ChevronDown } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

interface TaalSelectorProps {
  selectedTaal?: string
  onSelect?: (taal: string) => void
}

export default function TaalSelector({
  selectedTaal = 'Teentaal',
  onSelect,
}: TaalSelectorProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-2">Taal</Text>
      <TouchableOpacity className="bg-white border border-gray-300 rounded-lg px-4 py-3 flex-row justify-between items-center">
        <Text className="text-lg font-medium text-classical-brown">
          {selectedTaal}
        </Text>
        <ChevronDown size={20} color="#8B4513" />
      </TouchableOpacity>
    </View>
  )
}
