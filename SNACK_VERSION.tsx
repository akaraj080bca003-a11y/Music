/**
 * Music Player - Snack.expo.dev Version
 * 
 * INSTRUCTIONS:
 * 1. Go to https://snack.expo.dev
 * 2. Delete all code in the editor
 * 3. Copy and paste this ENTIRE file into Snack
 * 4. Click "Run" - app opens in browser/phone immediately
 * 
 * ⚡ Features: 4 screens, 60fps animations, premium blue theme, full player controls
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
  SafeAreaView,
  StatusBar,
  Animated,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// ============= THEME CONSTANTS =============
const Colors = {
  primary: '#1E3A8A',
  accent: '#3B82F6',
  background: '#0B1220',
  cardBg: '#111827',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textTertiary: '#6B7280',
  divider: '#1F2937',
};

const Typography = {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: 'bold' },
  body: { fontSize: 16 },
  bodyBold: { fontSize: 16, fontWeight: '600' },
  caption: { fontSize: 12 },
};

const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
const BorderRadius = { sm: 8, md: 12, lg: 16, xl: 20, full: 9999 };

const Shadows = {
  md: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
};

// ============= MOCK DATA =============
const mockTracks = [
  { id: '1', title: 'Midnight Dreams', artist: 'Luna Echo', album: 'Nocturnal', duration: 243, artworkUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop' },
  { id: '2', title: 'Electric Pulse', artist: 'Neon Synthwave', album: 'Neon Nights', duration: 267, artworkUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop' },
  { id: '3', title: 'Crystal Waters', artist: 'Ambient Flows', album: 'Serene Horizons', duration: 312, artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop' },
  { id: '4', title: 'Stellar Journey', artist: 'Cosmic Voyager', album: 'Space Odyssey', duration: 298, artworkUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=400&fit=crop' },
  { id: '5', title: 'Neon Vibes', artist: 'Digital Dreams', album: 'Cyber Reality', duration: 254, artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop' },
  { id: '6', title: 'Ocean Breeze', artist: 'Coastal Melodies', album: 'Beach Sunset', duration: 287, artworkUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop' },
];

const mockPlaylists = [
  { id: '1', title: 'Late Night', artworkUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop', trackCount: 24 },
  { id: '2', title: 'Workout Mix', artworkUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop', trackCount: 18 },
  { id: '3', title: 'Focus & Chill', artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop', trackCount: 32 },
  { id: '4', title: 'Party Vibes', artworkUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=300&fit=crop', trackCount: 42 },
];

// ============= UTILITIES =============
const formatTime = (secs) => {
  if (!secs || isNaN(secs)) return '0:00';
  const mins = Math.floor(secs / 60);
  const seconds = Math.floor(secs % 60);
  return `${mins}:${seconds.toString().padStart(2, '0')}`;
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

// ============= COMPONENTS =============

// Header Component
const Header = ({ onProfilePress }) => (
  <View style={styles.header}>
    <View>
      <Text style={[Typography.h2, { color: Colors.textPrimary, marginBottom: Spacing.xs }]}>
        {getGreeting()}
      </Text>
      <Text style={[Typography.caption, { color: Colors.textSecondary }]}>
        {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
      </Text>
    </View>
    <TouchableOpacity onPress={onProfilePress} style={styles.profileButton}>
      <MaterialIcons name="person" size={24} color={Colors.accent} />
    </TouchableOpacity>
  </View>
);

// Album Card Component
const AlbumCard = ({ title, subtitle, artworkUrl, onPress, size = 160 }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();

  return (
    <TouchableOpacity onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={0.7}>
      <Animated.View style={[{ width: size, height: size, transform: [{ scale: scaleAnim }] }]}>
        <View style={[{ borderRadius: BorderRadius.md, overflow: 'hidden', ...Shadows.md }]}>
          <Image source={{ uri: artworkUrl }} style={{ width: '100%', height: '75%' }} />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={[StyleSheet.absoluteFillObject, { top: '75%' }]} />
          <View style={{ paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, justifyContent: 'center', height: '25%' }}>
            <Text numberOfLines={2} style={[Typography.captionBold, { color: Colors.textPrimary }]}>{title}</Text>
            {subtitle && <Text numberOfLines={1} style={[Typography.caption, { color: Colors.textSecondary }]}>{subtitle}</Text>}
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

// Song Item Component
const SongItem = ({ track, isPlaying, onPress, isCurrent }) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[
      styles.songItem,
      isCurrent && { backgroundColor: `${Colors.accent}20` }
    ]}
  >
    <Image source={{ uri: track.artworkUrl }} style={styles.songThumbnail} />
    <View style={{ flex: 1, marginLeft: Spacing.md }}>
      <Text style={[Typography.body, { color: Colors.textPrimary, fontWeight: '600' }]}>{track.title}</Text>
      <Text style={[Typography.caption, { color: Colors.textSecondary, marginTop: Spacing.xs }]}>{track.artist}</Text>
    </View>
    {isCurrent && <MaterialIcons name="play-arrow" size={24} color={Colors.accent} />}
    <Text style={[Typography.caption, { color: Colors.textSecondary, marginLeft: Spacing.md }]}>{formatTime(track.duration)}</Text>
  </TouchableOpacity>
);

// Progress Bar Component
const ProgressBar = ({ progress, duration, onSeek }) => {
  const progressWidth = (progress / duration) * (screenWidth - Spacing.xl * 2);

  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressWidth }]} />
      </View>
      <View style={styles.timeRow}>
        <Text style={[Typography.caption, { color: Colors.textSecondary }]}>{formatTime(progress)}</Text>
        <Text style={[Typography.caption, { color: Colors.textSecondary }]}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
};

// ============= SCREENS =============

// Home Screen
const HomeScreen = ({ onNavigateSongList, onSelectTrack, onMiniPlayerPress }) => (
  <ScrollView style={styles.screenBg} showsVerticalScrollIndicator={false}>
    <Header onProfilePress={() => {}} />
    
    <View style={{ paddingHorizontal: Spacing.lg }}>
      <Text style={[Typography.h3, { color: Colors.textPrimary, marginBottom: Spacing.md }]}>Recently Played</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.xl }}>
        {mockTracks.slice(0, 3).map((t) => (
          <View key={t.id} style={{ marginRight: Spacing.md }}>
            <AlbumCard title={t.title} subtitle={t.artist} artworkUrl={t.artworkUrl} size={160} onPress={() => { onSelectTrack(t); onMiniPlayerPress(); }} />
          </View>
        ))}
      </ScrollView>

      <Text style={[Typography.h3, { color: Colors.textPrimary, marginBottom: Spacing.md }]}>Playlists</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.xl }}>
        {mockPlaylists.map((p) => (
          <View key={p.id} style={{ marginRight: Spacing.md }}>
            <AlbumCard title={p.title} subtitle={`${p.trackCount} songs`} artworkUrl={p.artworkUrl} size={160} />
          </View>
        ))}
      </ScrollView>

      <Text style={[Typography.h3, { color: Colors.textPrimary, marginBottom: Spacing.md }]}>Favorites</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {mockTracks.slice(3, 6).map((t) => (
          <View key={t.id} style={{ marginRight: Spacing.md }}>
            <AlbumCard title={t.title} subtitle={t.artist} artworkUrl={t.artworkUrl} size={160} onPress={() => { onSelectTrack(t); onMiniPlayerPress(); }} />
          </View>
        ))}
      </ScrollView>
    </View>

    <View style={{ height: 100 }} />
  </ScrollView>
);

// Song List Screen
const SongListScreen = ({ onBack, onSelectTrack, currentTrack, onMiniPlayerPress }) => (
  <View style={styles.screenBg}>
    <View style={styles.screenHeader}>
      <TouchableOpacity onPress={onBack}>
        <MaterialIcons name="arrow-back" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>
      <Text style={[Typography.h2, { color: Colors.textPrimary }]}>All Songs</Text>
      <View style={{ width: 24 }} />
    </View>
    <FlatList
      data={mockTracks}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => (
        <SongItem track={item} isCurrent={currentTrack?.id === item.id} onPress={() => { onSelectTrack(item); onMiniPlayerPress(); }} />
      )}
      style={{ flex: 1 }}
    />
  </View>
);

// Full Player Screen
const FullPlayerScreen = ({ onBack, track, isPlaying, onPlayPause, onNext, onPrev, progress, duration }) => {
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState('off');

  return (
    <LinearGradient colors={[Colors.background, Colors.primary]} style={styles.fullPlayer}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.fullPlayerHeader}>
          <TouchableOpacity onPress={onBack}>
            <MaterialIcons name="keyboard-arrow-down" size={32} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={[Typography.body, { color: Colors.textSecondary }]}>Now Playing</Text>
          <View style={{ width: 32 }} />
        </View>

        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.xl }}>
          <Image source={{ uri: track.artworkUrl }} style={styles.largeAlbumArt} />
        </View>

        <View style={{ paddingHorizontal: Spacing.lg }}>
          <Text style={[Typography.h1, { color: Colors.textPrimary, marginBottom: Spacing.xs }]}>{track.title}</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.xl }]}>{track.artist}</Text>

          <ProgressBar progress={progress} duration={track.duration} />

          <View style={styles.controlsRow}>
            <TouchableOpacity onPress={() => setShuffle(!shuffle)}>
              <MaterialIcons name="shuffle" size={28} color={shuffle ? Colors.accent : Colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPrev}>
              <MaterialIcons name="skip-previous" size={32} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPlayPause} style={styles.playButton}>
              <MaterialIcons name={isPlaying ? 'pause' : 'play-arrow'} size={40} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onNext}>
              <MaterialIcons name="skip-next" size={32} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRepeat(repeat === 'off' ? 'all' : 'one')}>
              <MaterialIcons name={repeat === 'off' ? 'repeat' : 'repeat-one'} size={28} color={repeat === 'off' ? Colors.textSecondary : Colors.accent} />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: Spacing.xl }}>
            {[{ icon: 'favorite-border', label: 'Like' }, { icon: 'lyrics', label: 'Lyrics' }, { icon: 'equalizer', label: 'EQ' }, { icon: 'share', label: 'Share' }].map((btn) => (
              <TouchableOpacity key={btn.icon} style={{ alignItems: 'center', gap: Spacing.xs }}>
                <MaterialIcons name={btn.icon} size={24} color={Colors.accent} />
                <Text style={[Typography.caption, { color: Colors.textSecondary }]}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

// Mini Player Component
const MiniPlayer = ({ track, isPlaying, onPlayPause, onPress, hidden }) => {
  if (hidden) return null;
  return (
    <LinearGradient colors={[`${Colors.cardBg}dd`, Colors.cardBg]} style={styles.miniPlayer}>
      <TouchableOpacity onPress={onPress} style={styles.miniContent}>
        <Image source={{ uri: track.artworkUrl }} style={{ width: 48, height: 48, borderRadius: BorderRadius.md }} />
        <View style={{ flex: 1, marginLeft: Spacing.md }}>
          <Text numberOfLines={1} style={[Typography.body, { color: Colors.textPrimary, fontWeight: '600' }]}>{track.title}</Text>
          <Text numberOfLines={1} style={[Typography.caption, { color: Colors.textSecondary }]}>{track.artist}</Text>
        </View>
        <TouchableOpacity onPress={(e) => { e.stopPropagation(); onPlayPause(); }}>
          <MaterialIcons name={isPlaying ? 'pause' : 'play-arrow'} size={24} color={Colors.accent} />
        </TouchableOpacity>
      </TouchableOpacity>
    </LinearGradient>
  );
};

// ============= MAIN APP =============
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [currentTrack, setCurrentTrack] = useState(mockTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [queueIndex, setQueueIndex] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 0.5;
        return next >= currentTrack.duration ? 0 : next;
      });
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack.duration]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => {
    const next = (queueIndex + 1) % mockTracks.length;
    setQueueIndex(next);
    setCurrentTrack(mockTracks[next]);
    setProgress(0);
  };
  const handlePrev = () => {
    const prev = (queueIndex - 1 + mockTracks.length) % mockTracks.length;
    setQueueIndex(prev);
    setCurrentTrack(mockTracks[prev]);
    setProgress(0);
  };

  return (
    <LinearGradient colors={[Colors.background, '#0A0E14']} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      
      {currentScreen === 'home' && <HomeScreen onNavigateSongList={() => setCurrentScreen('songList')} onSelectTrack={setCurrentTrack} onMiniPlayerPress={() => setCurrentScreen('home')} />}
      {currentScreen === 'songList' && <SongListScreen onBack={() => setCurrentScreen('home')} onSelectTrack={setCurrentTrack} currentTrack={currentTrack} onMiniPlayerPress={() => {}} />}
      {currentScreen === 'fullPlayer' && <FullPlayerScreen onBack={() => setCurrentScreen('home')} track={currentTrack} isPlaying={isPlaying} onPlayPause={handlePlayPause} onNext={handleNext} onPrev={handlePrev} progress={progress} duration={currentTrack.duration} />}

      {currentScreen !== 'fullPlayer' && (
        <MiniPlayer track={currentTrack} isPlaying={isPlaying} onPlayPause={handlePlayPause} onPress={() => setCurrentScreen('fullPlayer')} hidden={false} />
      )}

      {currentScreen === 'home' && (
        <TouchableOpacity style={styles.fab} onPress={() => setCurrentScreen('songList')}>
          <MaterialIcons name="library-music" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
}

// ============= STYLES =============
const styles = StyleSheet.create({
  container: { flex: 1 },
  screenBg: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.background },
  profileButton: { width: 44, height: 44, borderRadius: BorderRadius.full, backgroundColor: `${Colors.accent}20`, justifyContent: 'center', alignItems: 'center' },
  songItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.divider },
  songThumbnail: { width: 48, height: 48, borderRadius: BorderRadius.md },
  screenHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.background },
  progressContainer: { marginVertical: Spacing.lg },
  progressTrack: { height: 4, backgroundColor: Colors.divider, borderRadius: BorderRadius.full, overflow: 'hidden', marginBottom: Spacing.md },
  progressFill: { height: '100%', backgroundColor: Colors.accent },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  fullPlayer: { flex: 1 },
  fullPlayerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg },
  largeAlbumArt: { width: 280, height: 280, borderRadius: BorderRadius.lg, ...Shadows.md },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: Spacing.xl },
  playButton: { width: 60, height: 60, borderRadius: BorderRadius.full, backgroundColor: Colors.accent, justifyContent: 'center', alignItems: 'center' },
  miniPlayer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderTopWidth: 1, borderTopColor: `${Colors.accent}30` },
  miniContent: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: Spacing.md },
  fab: { position: 'absolute', bottom: 100, right: Spacing.lg, width: 56, height: 56, borderRadius: BorderRadius.full, backgroundColor: Colors.accent, justifyContent: 'center', alignItems: 'center' },
});
