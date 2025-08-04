import { AlertCircle, X } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

interface ErrorDisplayProps {
  error: string | null
  onDismiss?: () => void
}

export default function ErrorDisplay({ error, onDismiss }: ErrorDisplayProps) {
  if (!error) return null

  return (
    <View className="bg-red-50 border border-red-200 rounded-lg mx-6 mb-4 p-3">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <AlertCircle size={16} color="#dc2626" />
          <Text className="text-sm text-red-700 ml-2 flex-1">{error}</Text>
        </View>
        {onDismiss && (
          <TouchableOpacity
            className="ml-2 p-1"
            onPress={onDismiss}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <X size={14} color="#dc2626" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}
