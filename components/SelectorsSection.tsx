import { View } from 'react-native'
import PitchSelector from './PitchSelector'
import TaalSelector from './TaalSelector'
import TempoSelector from './TempoSelector'

interface SelectorsSectionProps {
  selectedPitch?: string
  selectedTaal?: string
  selectedTempo?: string
  onPitchSelect?: (pitch: string) => void
  onTaalSelect?: (taal: string) => void
  onTempoSelect?: (tempo: string) => void
}

export default function SelectorsSection({
  selectedPitch,
  selectedTaal,
  selectedTempo,
  onPitchSelect,
  onTaalSelect,
  onTempoSelect,
}: SelectorsSectionProps) {
  return (
    <View className="px-6 py-4">
      <PitchSelector selectedPitch={selectedPitch} onSelect={onPitchSelect} />
      <TaalSelector selectedTaal={selectedTaal} onSelect={onTaalSelect} />
      <TempoSelector selectedTempo={selectedTempo} onSelect={onTempoSelect} />
    </View>
  )
}
