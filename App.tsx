import React from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from './constants/theme';
import { Track, PlayerState } from './types';
import { mockTracks } from './constants/mockData';
import HomeScreen from './screens/HomeScreen';
import SongListScreen from './screens/SongListScreen';
import FullPlayerScreen from './screens/FullPlayerScreen';
import MiniPlayer from './components/MiniPlayer';

const { height: screenHeight } = Dimensions.get('window');

type Screen = 'home' | 'songList' | 'fullPlayer';

interface AppState {
  currentScreen: Screen;
  playerState: PlayerState;
}

const App: React.FC = () => {
  const [appState, setAppState] = React.useState<AppState>({
    currentScreen: 'home',
    playerState: {
      currentTrack: mockTracks[0],
      isPlaying: false,
      currentTime: 0,
      queue: mockTracks,
      queueIndex: 0,
    },
  });

  const [playProgress, setPlayProgress] = React.useState(0);

  // Simulate playback progress
  React.useEffect(() => {
    if (!appState.playerState.isPlaying) return;

    const interval = setInterval(() => {
      setPlayProgress((prev) => {
        const track = appState.playerState.currentTrack;
        if (!track) return prev;

        const newProgress = prev + (1000 / (track.duration * 1000));
        if (newProgress >= 100) {
          handleNextTrack();
          return 0;
        }
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [appState.playerState.isPlaying, appState.playerState.currentTrack]);

  const handleTrackPress = (trackIndex: number) => {
    const newTrack = mockTracks[trackIndex];
    setAppState((prev) => ({
      ...prev,
      playerState: {
        ...prev.playerState,
        currentTrack: newTrack,
        queueIndex: trackIndex,
        isPlaying: true,
      },
    }));
    setPlayProgress(0);
  };

  const handlePlayPause = () => {
    setAppState((prev) => ({
      ...prev,
      playerState: {
        ...prev.playerState,
        isPlaying: !prev.playerState.isPlaying,
      },
    }));
  };

  const handleNextTrack = () => {
    const nextIndex = (appState.playerState.queueIndex + 1) % mockTracks.length;
    handleTrackPress(nextIndex);
  };

  const handlePreviousTrack = () => {
    const prevIndex = appState.playerState.queueIndex === 0
      ? mockTracks.length - 1
      : appState.playerState.queueIndex - 1;
    handleTrackPress(prevIndex);
  };

  const handleSeek = (time: number) => {
    const track = appState.playerState.currentTrack;
    if (track) {
      const newProgress = (time / track.duration) * 100;
      setPlayProgress(Math.min(100, Math.max(0, newProgress)));
    }
  };

  const navigateTo = (screen: Screen) => {
    setAppState((prev) => ({
      ...prev,
      currentScreen: screen,
    }));
  };

  const currentTrack = appState.playerState.currentTrack;
  const duration = currentTrack?.duration || 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.background}
        translucent={Platform.OS === 'android'}
      />

      <View style={styles.container}>
        {appState.currentScreen === 'home' && (
          <HomeScreen
            onTrackPress={handleTrackPress}
            onPlaylistPress={() => navigateTo('songList')}
          />
        )}

        {appState.currentScreen === 'songList' && (
          <SongListScreen
            currentTrackId={currentTrack?.id}
            onTrackPress={handleTrackPress}
            onBackPress={() => navigateTo('home')}
          />
        )}

        {appState.currentScreen === 'fullPlayer' && currentTrack && (
          <FullPlayerScreen
            track={currentTrack}
            isPlaying={appState.playerState.isPlaying}
            progress={playProgress}
            duration={duration}
            onClose={() => navigateTo('home')}
            onPlayPause={handlePlayPause}
            onPrevious={handlePreviousTrack}
            onNext={handleNextTrack}
            onSeek={handleSeek}
          />
        )}

        {/* Mini Player - Always visible at bottom */}
        {appState.currentScreen !== 'fullPlayer' && (
          <MiniPlayer
            track={currentTrack}
            isPlaying={appState.playerState.isPlaying}
            onPress={() => navigateTo('fullPlayer')}
            onPlayPause={handlePlayPause}
            progress={playProgress / 100}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default App;
