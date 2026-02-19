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
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { Track } from '../types';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { height: screenHeight } = Dimensions.get('window');

interface MiniPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onPress: () => void;
  onPlayPause: () => void;
  progress: number;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({
  track,
  isPlaying,
  onPress,
  onPlayPause,
  progress,
}) => {
  const [slideAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: track ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [track]);

  if (!track) {
    return null;
  }

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [120, 0],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={[styles.blurContainer, styles.frostedGlass]}>
        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.7}
          style={styles.touchable}
        >
          <View style={styles.content}>
            {/* Album Art */}
            <Image
              source={{ uri: track.artworkUrl }}
              style={styles.artwork}
            />

            {/* Song Info */}
            <View style={styles.infoContainer}>
              <Text
                style={[Typography.body, styles.title]}
                numberOfLines={1}
              >
                {track.title}
              </Text>
              <Text
                style={[Typography.caption, styles.artist]}
                numberOfLines={1}
              >
                {track.artist}
              </Text>
            </View>

            {/* Progress */}
            <View style={styles.progressContainer}>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.round(progress * 100)}%`,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Play Button */}
            <TouchableOpacity
              onPress={onPlayPause}
              style={styles.playButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialIcons
                name={isPlaying ? 'pause' : 'play-arrow'}
                size={24}
                color={Colors.accent}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  blurContainer: {
    overflow: 'hidden',
  },
  frostedGlass: {
    backgroundColor: `${Colors.cardBg}dd`,
    borderTopColor: Colors.divider,
    borderTopWidth: 1,
  },
  touchable: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingBottom: Platform.OS === 'android' ? Spacing.md : Spacing.lg + 20,
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.divider,
    marginRight: Spacing.md,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 2,
  },
  artist: {
    color: Colors.textSecondary,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  progressTrack: {
    height: 2,
    backgroundColor: `${Colors.accent}30`,
  },
  progressFill: {
    height: 2,
    backgroundColor: Colors.accent,
  },
  playButton: {
    marginLeft: Spacing.md,
    padding: Spacing.sm,
  },
});

export default MiniPlayer;
