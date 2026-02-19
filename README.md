# Music Player - Modern Android Music Player UI

A premium, modern music player application built with React Native and Expo, featuring a sophisticated blue-themed design inspired by Spotify.

## 🎨 Design Features

### Color Scheme (Blue-Based Theme)
- **Primary Color**: #1E3A8A (Deep Blue)
- **Accent Color**: #3B82F6 (Bright Blue) 
- **Background**: #0B1220 (Dark Navy)
- **Card Background**: #111827
- **Text Primary**: #FFFFFF
- **Text Secondary**: #9CA3AF

### UI/UX Highlights
✨ **Smooth Animations** - 60fps transitions using React Native Reanimated
🎵 **Premium Design** - Glassmorphism effects with blur backgrounds
📱 **Responsive Layout** - Optimized for Android and iOS devices
🎨 **Dark Theme** - Easy on the eyes with beautiful gradients
⚡ **Performance Optimized** - Efficient FlatList rendering
🔵 **Blue Aesthetic** - Consistent blue color throughout the app

## 📱 Screens

### 1. Home Screen
- Greeting header with user profile icon
- Recently Played section (horizontal scroll)
- Your Playlists section (horizontal scroll)
- Favorites section (horizontal scroll)
- Smooth album cards with animations
- Mini player at the bottom

### 2. Song List Screen
- Vertical list of all songs
- Album art thumbnails
- Currently playing indicator
- Three-dot menu for each song
- Smooth navigation

### 3. Mini Player (Always Visible)
- Fixed at bottom of screen
- Album art thumbnail
- Song title and artist
- Play/Pause button
- Progress bar
- Blur background effect
- Tap to expand to full screen
- Smooth slide-up animation

### 4. Full Screen Player
- Large centered album art (280x280)
- Blurred album background
- Song title, artist, album info
- Animated progress bar with seekable interaction
- Playback controls:
  - Shuffle button
  - Previous button
  - Large play/pause button (80x80)
  - Next button
  - Repeat button
- Bottom controls:
  - Favorite button
  - Lyrics button
  - Equalizer button
  - Share button
- Time display (elapsed/remaining)
- Smooth fade and scale animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI for building (`npm install -g eas-cli`)

### Installation

```bash
# Navigate to the project directory
cd music

# Install dependencies
npm install

# Or with yarn
yarn install
```

### Development

```bash
# Start the development server
npm start

# Run on Android device/emulator
npm run android

# Or run on iOS device/emulator
npm run ios

# Run on web browser
npm run web
```

### Building with EAS

```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both platforms
eas build --platform all
```

## 📦 Dependencies

### Core
- **expo**: v50.0.0 - Framework for React Native apps
- **react**: 18.2.0 - UI library
- **react-native**: 0.73.0 - Mobile framework
- **typescript**: ^5.0.0 - Type safety

### Navigation & State
- **@react-navigation/native** - Navigation library
- **@react-navigation/stack** - Stack navigation
- **@react-navigation/bottom-tabs** - Tab navigation

### Animations & Effects
- **react-native-reanimated**: ~3.6.0 - Smooth 60fps animations
- **expo-blur**: ~13.0.0 - Blur background effects
- **expo-linear-gradient**: ~13.0.0 - Gradient backgrounds
- **lottie-react-native**: 6.7.0 - Lottie animations

### UI Components
- **react-native-gesture-handler**: ~2.14.0 - Gesture handling
- **react-native-safe-area-context**: 4.7.2 - Safe area support
- **react-native-screens**: ~3.27.0 - Native screens
- **react-native-svg**: ^13.14.0 - SVG support

## 📁 Project Structure

```
music/
├── App.tsx                 # Main app component with navigation
├── index.ts               # Entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── babel.config.js        # Babel config
├── assets/                # Icons, splash screens, fonts
├── components/
│   ├── AlbumCard.tsx     # Album card component for scrolling
│   ├── SongItem.tsx      # Song list item component
│   ├── Header.tsx        # Home screen header
│   ├── MiniPlayer.tsx    # Bottom sticky player
│   └── ProgressBar.tsx   # Animated progress bar
├── screens/
│   ├── HomeScreen.tsx    # Home/Discovery screen
│   ├── SongListScreen.tsx # All songs list
│   └── FullPlayerScreen.tsx # Full screen player
├── constants/
│   ├── theme.ts          # Colors, typography, spacing
│   └── mockData.ts       # Sample track data
├── types/
│   └── index.ts          # TypeScript interfaces
└── utils/
    ├── animations.ts     # Animation utilities
    └── helpers.ts        # Helper functions
```

## 🎬 Features

### Animations
- **Fade Transitions** - Smooth screen transitions (300ms)
- **Scale Effects** - Button press feedback
- **Slide Animations** - Mini player expansion (spring physics)
- **Progress Animation** - Smooth progress bar updates
- **Blur Effects** - Glassmorphism backgrounds

### Player Features
- **Playback Control** - Play, pause, next, previous
- **Shuffle Mode** - Randomize queue
- **Repeat Options** - Off, all, one track
- **Progress Seeking** - Tap/drag to seek
- **Time Display** - Elapsed and remaining time
- **Queue Management** - Continuous playback

### UI/UX
- **Horizontal Scrolling** - Smooth album/playlist scrolling
- **Touch Feedback** - Visual feedback on all interactions
- **Blur Backgrounds** - Premium glassmorphism effects
- **Gradients** - Beautiful color transitions
- **Shadows** - Depth and hierarchy
- **Safe Area Support** - Works on notched devices

## 🎯 Design System

### Typography Scales
- **H1**: 32px, Bold (Headers)
- **H2**: 24px, Bold (Section titles)
- **H3**: 20px, Bold (Subsection titles)
- **Body**: 16px, Regular (Main content)
- **Body Bold**: 16px, Semi-bold (Emphasized content)
- **Caption**: 12px, Regular (Helper text)
- **Caption Bold**: 12px, Semi-bold (Labels)

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **xxl**: 32px

### Border Radius
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **full**: 9999px (circles)

### Shadows
- **sm**: Light shadow (3-4dp elevation)
- **md**: Medium shadow (5-8dp elevation)
- **lg**: Large shadow (8-12dp elevation)

## 🔧 Configuration

### Expo Plugins
The project uses the `expo-blur` plugin for native blur effects. Ensure it's included in `app.json`.

### Babel Configuration
The Babel config includes `react-native-reanimated/plugin` for proper animation support.

### EAS Build
Configure your EAS account and add credentials for building with EAS.

## 📝 Mock Data

The app includes mock data for:
- 6 Sample tracks with artwork URLs
- 4 Sample playlists
- Recently played tracks
- Artist and album information

Update the mock data in `constants/mockData.ts` with real API calls for production.

## 🚀 Performance Optimizations

- **FlatList Optimization** - Efficient rendering with `scrollEventThrottle`
- **Animated Values** - Native driver-enabled animations (60fps)
- **Image Optimization** - Proper sizing and caching
- **Memory Management** - Cleanup in useEffect hooks
- **Lazy Loading** - Components load on demand

## 📱 Device Support

- **Android**: API 26+ (Android 10+)
- **iOS**: 13.0+
- **Web**: Modern browsers with ES2020 support

## 🎓 Learning Resources

### React Native
- [React Native Documentation](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)

### Animation
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [React Native Animation Guide](https://reactnative.dev/docs/animated)

### Design
- [Material Design](https://material.io)
- [Spotify Design System](https://developer.spotify.com/design)

## 🐛 Troubleshooting

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install

# Reset Expo cache
expo start -c
```

### Android-Specific
- Ensure Android SDK is installed (API 26+)
- Check ANDROID_HOME environment variable
- Clear Android build cache: `./gradlew clean`

### iOS-Specific
- Update CocoaPods: `pod repo update`
- Clear Xcode build cache: `xcode-select --reset`

## 📄 License

This project is open source and available for personal and commercial use.

## 🎉 Credits

Built with ❤️ using React Native and Expo. Inspired by Spotify's modern design aesthetic but with a premium blue theme.

---

**Note**: This is a UI demonstration project. To add real music playback, integrate with a music streaming service API (Spotify, Apple Music, etc.) or local media libraries.
