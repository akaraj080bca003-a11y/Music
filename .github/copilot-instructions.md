# Music Player - React Native + Expo

## Project Overview
Modern Android music player UI built with React Native + Expo, featuring a premium blue-themed design inspired by Spotify.

## Technology Stack
- **Framework**: React Native + Expo
- **Language**: TypeScript
- **Animations**: react-native-reanimated
- **Styling**: Theme system with Colors, Typography, Spacing
- **Navigation**: Manual screen management
- **State**: React hooks (useState, useEffect)

## Project Structure

### Screens
- `HomeScreen.tsx` - Discovery with horizontal scrolling
- `SongListScreen.tsx` - Full song list with animations
- `FullPlayerScreen.tsx` - Premium full-screen player

### Components
- `AlbumCard.tsx` - Scrollable album cards
- `SongItem.tsx` - List item with play indicator
- `Header.tsx` - Home screen greeting header
- `MiniPlayer.tsx` - Sticky bottom player
- `ProgressBar.tsx` - Seekable progress bar

### Constants & Utils
- `constants/theme.ts` - Colors, typography, spacing, shadows
- `constants/mockData.ts` - Sample track/playlist data
- `utils/animations.ts` - Reanimated animation configs
- `utils/helpers.ts` - Utility functions (formatTime, etc)
- `types/index.ts` - TypeScript interfaces

## Key Features
- Spotify-style layout with horizontal scrolling
- Smooth 60fps animations using Reanimated
- Blur background effects (expo-blur)
- Mini player with expand animation
- Full-screen player with controls
- Shuffle/repeat functionality
- Progress seeking
- Optimized FlatList rendering

## Color Theme
- Primary: #1E3A8A (Deep Blue)
- Accent: #3B82F6 (Bright Blue)
- Background: #0B1220 (Dark Navy)
- Card: #111827
- Text Primary: #FFFFFF
- Text Secondary: #9CA3AF

## Development Commands
```bash
npm install          # Install dependencies
npm start           # Start dev server
npm run android     # Run on Android
npm run ios         # Run on iOS
npm run web         # Run on web
eas build --platform android  # Build Android app
```

## Performance Considerations
- FlatList with optimized rendering
- Animated values use native driver
- Memoization patterns for components
- Efficient state management
- Image optimization with proper sizing

## Next Steps for Enhancement
1. Integrate real music API (Spotify SDK, Apple Music, etc.)
2. Add actual audio playback (expo-av)
3. Implement playlist creation/editing
4. Add search functionality
5. User authentication
6. Favorite/library management
7. Music visualization
8. Offline caching

## Build & Deployment
- EAS Build compatible
- No unsupported native libraries
- All dependencies Expo-compatible
- Ready for Android 10+ and iOS 13+
