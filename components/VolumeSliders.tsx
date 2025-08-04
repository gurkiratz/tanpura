import Slider from '@react-native-community/slider'
import { Minus, Music, Plus, Volume2 } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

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
        <View className="flex-row items-center">
          <TouchableOpacity
            className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center mr-4"
            onPress={() =>
              onTanpuraVolumeChange?.(Math.max(0, tanpuraVolume - 10))
            }
          >
            <Minus size={14} color="#8B4513" />
          </TouchableOpacity>

          <View className="flex-1">
            <Slider
              style={{ height: 40 }}
              minimumValue={0}
              maximumValue={100}
              value={tanpuraVolume}
              onValueChange={(value) =>
                onTanpuraVolumeChange?.(Math.round(value))
              }
              minimumTrackTintColor="#8B4513"
              maximumTrackTintColor="#e5e7eb"
              thumbTintColor="#8B4513"
            />
          </View>

          <TouchableOpacity
            className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center ml-4"
            onPress={() =>
              onTanpuraVolumeChange?.(Math.min(100, tanpuraVolume + 10))
            }
          >
            <Plus size={14} color="#8B4513" />
          </TouchableOpacity>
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
        <View className="flex-row items-center">
          <TouchableOpacity
            className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center mr-4"
            onPress={() => onTablaVolumeChange?.(Math.max(0, tablaVolume - 10))}
          >
            <Minus size={14} color="#8B4513" />
          </TouchableOpacity>

          <View className="flex-1">
            <Slider
              style={{ height: 40 }}
              minimumValue={0}
              maximumValue={100}
              value={tablaVolume}
              onValueChange={(value) =>
                onTablaVolumeChange?.(Math.round(value))
              }
              minimumTrackTintColor="#8B4513"
              maximumTrackTintColor="#e5e7eb"
              thumbTintColor="#8B4513"
            />
          </View>

          <TouchableOpacity
            className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center ml-4"
            onPress={() =>
              onTablaVolumeChange?.(Math.min(100, tablaVolume + 10))
            }
          >
            <Plus size={14} color="#8B4513" />
          </TouchableOpacity>
        </View>
        <Text className="text-xs text-gray-500 text-right mt-1">
          {tablaVolume}%
        </Text>
      </View>
    </View>
  )
}
