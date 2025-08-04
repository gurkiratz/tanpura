import '@/global.css'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        // headerShown: false, // We're using our own Header component
        title: 'Riyaaz App',
      }}
    />
  )
}
