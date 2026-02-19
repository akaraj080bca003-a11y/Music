import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  GestureResponderEvent,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface AlbumCardProps {
  id: string;
  title: string;
  artworkUrl: string;
  subtitle?: string;
  onPress?: () => void;
  size?: 'small' | 'large';
}

const AlbumCard: React.FC<AlbumCardProps> = ({
  title,
  artworkUrl,
  subtitle,
  onPress,
  size = 'small',
}) => {
  const [scaleAnim] = React.useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const cardSize = size === 'small' ? 160 : 240;

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.7}
    >
      <Animated.View
        style={[
          styles.container,
          {
            width: cardSize,
            height: cardSize,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={[styles.imageContainer, { borderRadius: BorderRadius.md }]}>
          <Image
            source={{ uri: artworkUrl }}
            style={styles.image}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.6)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.gradient}
          />
        </View>
        
        <View style={styles.textContainer}>
          <Text
            style={[Typography.captionBold, styles.title]}
            numberOfLines={2}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[Typography.caption, styles.subtitle]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          )}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: Spacing.md,
    marginBottom: Spacing.sm,
  },
  imageContainer: {
    width: '100%',
    height: '75%',
    overflow: 'hidden',
    ...Shadows.md,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  textContainer: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    justifyContent: 'center',
  },
  title: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  subtitle: {
    color: Colors.textSecondary,
    marginTop: 2,
  },
});

export default AlbumCard;
