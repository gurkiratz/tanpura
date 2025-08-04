import { Music, Volume2 } from 'lucide-react-native'
import { Text, View } from 'react-native'

interface VolumeSlidersProps {
  tanpuraVolume?: number
  tablaVolume?: number
  onTanpuraVolumeChange?: (volume: number) => void
  onTablaVolumeChange?: (volume: number) => void
}

export default function VolumeSliders({
  tanpuraVolume = 70,
  tablaVolume = 50,
  onTanpuraVolumeChange,
  onTablaVolumeChange,
}: VolumeSlidersProps) {
  return (
    <View className="mb-6">
      {/* Tanpura Volume */}
      <View className="mb-4">
        <View className="flex-row items-center mb-2">
          <Music size={16} color="#8B4513" />
          <Text className="text-sm font-medium text-gray-700 ml-2">
            Tanpura Volume
          </Text>
        </View>
        <View className="bg-gray-200 h-2 rounded-full">
          <View
            className="bg-classical-brown h-2 rounded-full"
            style={{ width: `${tanpuraVolume}%` }}
          />
        </View>
        <Text className="text-xs text-gray-500 text-right mt-1">
          {tanpuraVolume}%
        </Text>
      </View>

      {/* Tabla Volume */}
      <View>
        <View className="flex-row items-center mb-2">
          <Volume2 size={16} color="#8B4513" />
          <Text className="text-sm font-medium text-gray-700 ml-2">
            Tabla Volume
          </Text>
        </View>
        <View className="bg-gray-200 h-2 rounded-full">
          <View
            className="bg-classical-brown h-2 rounded-full"
            style={{ width: `${tablaVolume}%` }}
          />
        </View>
        <Text className="text-xs text-gray-500 text-right mt-1">
          {tablaVolume}%
        </Text>
      </View>
    </View>
  )
}
