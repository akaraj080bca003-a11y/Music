import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import ProgressBar from '../components/ProgressBar';
import { Track } from '../types';
import { formatTime } from '../utils/helpers';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface FullPlayerScreenProps {
  track: Track;
  isPlaying: boolean;
  progress: number;
  duration: number;
  onClose: () => void;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
}

const FullPlayerScreen: React.FC<FullPlayerScreenProps> = ({
  track,
  isPlaying,
  progress,
  duration,
  onClose,
  onPlayPause,
  onPrevious,
  onNext,
  onSeek,
}) => {
  const [slideAnim] = React.useState(new Animated.Value(0));
  const [shuffle, setShuffle] = React.useState(false);
  const [repeat, setRepeat] = React.useState<'off' | 'all' | 'one'>('off');

  React.useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleClose = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [screenHeight, 0],
  });

  const currentTime = (progress / 100) * duration;
  const remainingTime = duration - currentTime;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <LinearGradient
        colors={[
          Colors.background,
          Colors.primary,
          Colors.background,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Close Button */}
        <TouchableOpacity
          onPress={handleClose}
          style={styles.closeButton}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <MaterialIcons name="keyboard-arrow-down" size={32} color={Colors.accent} />
        </TouchableOpacity>

        {/* Blurred Album Background */}
        <View style={styles.blurBackground}>
          <Image
            source={{ uri: track.artworkUrl }}
            style={styles.backgroundImage}
            blurRadius={50}
          />
          <View style={styles.blurOverlay} />
        </View>

        {/* Album Art - Centered */}
        <View style={styles.albumContainer}>
          <View style={styles.albumShadow}>
            <Image
              source={{ uri: track.artworkUrl }}
              style={styles.albumArt}
            />
          </View>
        </View>

        {/* Song Info */}
        <View style={styles.infoContainer}>
          <Text
            style={[Typography.h2, styles.songTitle]}
            numberOfLines={2}
          >
            {track.title}
          </Text>
          <Text
            style={[Typography.body, styles.artistName]}
            numberOfLines={1}
          >
            {track.artist}
          </Text>
          <Text
            style={[Typography.caption, styles.albumName]}
            numberOfLines={1}
          >
            {track.album}
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <ProgressBar
            progress={progress / 100}
            duration={duration}
            onSeek={onSeek}
            animated={true}
          />
          <View style={styles.timeContainer}>
            <Text style={[Typography.caption, styles.time]}>
              {formatTime(currentTime)}
            </Text>
            <Text style={[Typography.caption, styles.time]}>
              -{formatTime(remainingTime)}
            </Text>
          </View>
        </View>

        {/* Controls Row 1 - Shuffle & Repeat */}
        <View style={styles.controlsRow1}>
          <TouchableOpacity
            onPress={() => setShuffle(!shuffle)}
            style={[styles.controlButton, shuffle && styles.controlButtonActive]}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name="shuffle"
              size={24}
              color={shuffle ? Colors.accent : Colors.textSecondary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              const nextRepeat: typeof repeat = repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off';
              setRepeat(nextRepeat);
            }}
            style={[styles.controlButton, repeat !== 'off' && styles.controlButtonActive]}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name={repeat === 'one' ? 'repeat-one' : 'repeat'}
              size={24}
              color={repeat !== 'off' ? Colors.accent : Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* Controls Row 2 - Play Buttons */}
        <View style={styles.playControls}>
          {/* Previous */}
          <TouchableOpacity
            onPress={onPrevious}
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          >
            <MaterialIcons name="skip-previous" size={40} color={Colors.textSecondary} />
          </TouchableOpacity>

          {/* Play/Pause - Large Button */}
          <TouchableOpacity
            onPress={onPlayPause}
            style={styles.playButton}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={isPlaying ? 'pause' : 'play-arrow'}
              size={48}
              color={Colors.textPrimary}
            />
          </TouchableOpacity>

          {/* Next */}
          <TouchableOpacity
            onPress={onNext}
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          >
            <MaterialIcons name="skip-next" size={40} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Bottom Controls */}
        <View style={styles.bottomControls}>
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons name="favorite" size={24} color={Colors.accent} />
          </TouchableOpacity>

          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons name="subtitles" size={24} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons name="equalizer" size={24} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons name="share" size={24} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 50 }} />
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.background,
    zIndex: 100,
  },
  gradient: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: Platform.OS === 'android' ? Spacing.lg : Spacing.xl,
    left: Spacing.lg,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  blurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: `${Colors.primary}80`,
  },
  albumContainer: {
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    zIndex: 5,
  },
  albumShadow: {
    ...Shadows.lg,
  },
  albumArt: {
    width: 280,
    height: 280,
    borderRadius: BorderRadius.xl,
    resizeMode: 'cover',
  },
  infoContainer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    zIndex: 5,
  },
  songTitle: {
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  artistName: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  albumName: {
    color: Colors.textTertiary,
    textAlign: 'center',
  },
  progressSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    zIndex: 5,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  time: {
    color: Colors.textSecondary,
  },
  controlsRow1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    zIndex: 5,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: `${Colors.cardBg}`,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  controlButtonActive: {
    backgroundColor: `${Colors.accent}20`,
    borderColor: Colors.accent,
  },
  playControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    gap: Spacing.xl,
    zIndex: 5,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    zIndex: 5,
  },
});

export default FullPlayerScreen;
