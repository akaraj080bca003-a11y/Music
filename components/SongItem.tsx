import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { Track } from '../types';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface SongItemProps {
  track: Track;
  isPlaying?: boolean;
  onPress: () => void;
  onMenuPress?: () => void;
}

const SongItem: React.FC<SongItemProps> = ({
  track,
  isPlaying = false,
  onPress,
  onMenuPress,
}) => {
  const [scaleAnim] = React.useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.98,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.6}
    >
      <Animated.View
        style={[
          styles.container,
          isPlaying && styles.containerPlaying,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* Album Art */}
        <View style={styles.artworkContainer}>
          <Image
            source={{ uri: track.artworkUrl }}
            style={styles.artwork}
          />
          {isPlaying && (
            <View style={styles.playingIndicator}>
              <MaterialIcons name="music-note" size={16} color={Colors.accent} />
            </View>
          )}
        </View>

        {/* Song Info */}
        <View style={styles.infoContainer}>
          <Text
            style={[Typography.bodyBold, styles.title]}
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

        {/* Menu Button */}
        <TouchableOpacity
          onPress={onMenuPress}
          style={styles.menuButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialIcons name="more-vert" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.cardBg,
    borderRadius: BorderRadius.md,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    ...Shadows.sm,
  },
  containerPlaying: {
    backgroundColor: `${Colors.accent}22`,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  artworkContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  artwork: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.divider,
  },
  playingIndicator: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  artist: {
    color: Colors.textSecondary,
  },
  menuButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.sm,
  },
});

export default SongItem;
