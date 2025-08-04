# Tanpura App Development Roadmap

## Project Overview

Building an Indian classical music practice app with seamless tanpura and tabla audio looping for riyaaz (practice sessions).

---

## 📱 **PHASE 0: Foundation** ✅ _COMPLETED_

**Goal**: Complete UI/UX foundation

### Completed Items

- ✅ Project setup with Expo + React Native
- ✅ NativeWind + Tailwind CSS configuration
- ✅ Custom color theme (classical brown/maroon)
- ✅ Complete component architecture
- ✅ Main screen layout with all UI elements
- ✅ TypeScript interfaces and state management
- ✅ Haptic feedback integration

---

## 🎵 **PHASE 1: MVP - Basic Tanpura Playback** 🎯 _CURRENT TARGET_

**Goal**: Single tanpura file with seamless looping

### 1.1 Audio Foundation

- [x] Install and configure `expo-av` for audio playback
- [x] Set up audio session configuration for background playback
- [x] Implement basic audio service/hook for state management

### 1.2 Single Tanpura Implementation

- [x] Load the existing `C# Tanpura.mp3` file
- [x] Implement play/pause functionality
- [x] Connect play/pause button to actual audio controls

### 1.3 Volume Control

- [ ] Implement tanpura volume slider functionality
- [x] Connect volume state to audio playback level
- [ ] Add volume persistence (AsyncStorage)

### 1.4 Status Integration

- [ ] Update status bar to reflect actual playback state
- [ ] Show "Playing: C#" when audio is active
- [ ] Add loading states and error handling

### 1.5 Polish & UX

- [ ] Add fade-in/fade-out transitions
- [ ] Implement proper loading indicators
- [ ] Test on physical devices for audio quality
- [ ] Background playbook behavior testing

**MVP Success Criteria**:

- ✅ Single C# tanpura plays seamlessly in loop
- ✅ Play/pause controls work perfectly
- ✅ Volume control functional
- ✅ Works in background/when screen locks

---

## 🎼 **PHASE 2: Enhanced Tanpura Features**

**Goal**: Multiple pitches and improved audio experience

### 2.1 Multiple Pitches

- [ ] Add tanpura audio files for common pitches (C, D, E, F, G, A, B)
- [ ] Implement pitch selector dropdown functionality
- [ ] Dynamic audio file loading based on selection
- [ ] Smooth transitions between different pitches

### 2.2 Audio Quality Improvements

- [ ] Reduce audio file size
- [ ] Add seamless looping (gapless playback)
- [ ] Implement crossfading for smooth transitions
- [ ] Add audio buffering optimization
- [ ] Fine-tune looping for perfect seamlessness
- [ ] Audio compression/quality optimization

### 2.3 User Preferences

- [ ] Save last selected pitch (AsyncStorage)
- [ ] Save volume preferences
- [ ] Add app settings screen (basic)

---

## 🥁 **PHASE 3: Tabla Integration**

**Goal**: Add tabla rhythm section

### 3.1 Tabla Foundation

- [ ] Add tabla audio files for basic taals (Teentaal, Keherwa, Dadra)
- [ ] Implement tabla-specific audio service
- [ ] Add tabla volume controls (separate from tanpura)

### 3.2 Taal Selection

- [ ] Implement taal selector dropdown
- [ ] Load different tabla patterns based on selection
- [ ] Synchronization between tanpura and tabla

### 3.3 Tempo Control

- [ ] Implement tempo selector functionality
- [ ] Add tempo adjustment for tabla (slow, medium, fast)
- [ ] Real-time tempo changes without stopping audio

### 3.4 Mixed Playback

- [ ] Simultaneous tanpura + tabla playback
- [ ] Independent volume controls for each
- [ ] Synchronized start/stop controls

---

## ⚡ **PHASE 4: Advanced Features**

**Goal**: Professional practice tools

### 4.1 Advanced Controls

- [ ] Practice timer (set duration for riyaaz sessions)
- [ ] Gradual tempo increase (for practice progression)
- [ ] Custom tabla patterns/variations

### 4.2 Audio Effects

- [ ] Reverb/hall effect options
- [ ] EQ controls for different room acoustics
- [ ] Fine-tuning controls for tanpura

### 4.3 Practice Features

- [ ] Session recording capability
- [ ] Practice session history/logs
- [ ] Favorite combinations (pitch + taal + tempo)

---

## 🚀 **PHASE 5: Polish & Distribution**

**Goal**: Production-ready app

### 5.1 Performance Optimization

- [ ] Audio latency optimization
- [ ] Memory usage optimization
- [ ] Battery usage optimization
- [ ] App size optimization

### 5.2 Platform Features

- [ ] iOS Control Center integration
- [ ] Lock screen controls
- [ ] Apple Watch/Android Wear support
- [ ] CarPlay/Android Auto support

### 5.3 App Store Preparation

- [ ] App icons and splash screens
- [ ] App Store screenshots and descriptions
- [ ] Privacy policy and legal compliance
- [ ] Beta testing with musicians

---

## 📋 **Technical Specifications**

### Audio Requirements

- **Format**: High-quality MP3 or WAV
- **Looping**: Gapless, seamless transitions
- **Background**: Continues when app backgrounded
- **Quality**: Studio-quality recordings for authentic sound

### Performance Targets

- **App startup**: < 2 seconds
- **Audio load time**: < 1 second
- **Memory usage**: < 100MB during playback
- **Battery impact**: Minimal (optimized for long practice sessions)

### Device Support

- **iOS**: 13.0+
- **Android**: API level 24+ (Android 7.0)
- **Tablets**: Full iPad and Android tablet support

---

## 🎯 **Current Focus: PHASE 1 MVP**

**Next Steps**:

1. Install `expo-av` audio library
2. Implement basic audio service
3. Connect existing C# tanpura file to play/pause button
4. Add seamless looping capability
5. Implement volume control functionality

**Estimated Timeline**: 1-2 weeks for MVP completion

---

## 📝 **Notes**

- Focus on audio quality and seamless looping - this is the core value proposition
- Keep UI minimal and distraction-free for practice sessions
- Test extensively on real devices with musicians
- Consider different headphone/speaker setups during testing
- Maintain cultural authenticity in sound and design choices

---

## 📱 **Background Audio Expected Behavior (iOS/Android)**

**Note**: Background audio only works in standalone builds (TestFlight/App Store), not in Expo Go.

### Expected functionality in production build:

- ✅ **Press home button** → Audio continues playing
- ✅ **Lock screen** → Audio continues playing
- ✅ **Switch to other apps** → Audio continues playing
- ✅ **Control Center** → Shows tanpura audio controls
- ✅ **Silent mode** → Audio plays (playsInSilentMode: true)
- ✅ **Phone calls** → Audio ducks appropriately

### 📱 To Test Background Audio on iOS:

**Option 1: Build for TestFlight/App Store**

```bash
# Build for iOS
eas build --platform ios --profile preview
```

**Option 2: Build Development Build**

```bash
# Create development build with proper entitlements
eas build --platform ios --profile development
```
