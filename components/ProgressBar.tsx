import React from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  GestureResponderEvent,
} from 'react-native';
import { Colors, BorderRadius } from '../constants/theme';
import { PanGestureHandler, State } from 'react-native-gesture-handler';

interface ProgressBarProps {
  progress: number; // 0 to 1
  duration: number;
  onSeek?: (newTime: number) => void;
  animated?: boolean;
}

const { width: screenWidth } = Dimensions.get('window');

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  duration,
  onSeek,
  animated = true,
}) => {
  const progressWidth = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (animated) {
      Animated.timing(progressWidth, {
        toValue: progress,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      progressWidth.setValue(progress);
    }
  }, [progress]);

  const handleSeek = (event: any) => {
    const { x } = event.nativeEvent;
    const newProgress = Math.max(0, Math.min(1, x / (screenWidth - 32)));
    const newTime = newProgress * duration;
    onSeek?.(newTime);
  };

  const progressPercent = progressWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <PanGestureHandler
      onGestureEvent={({ nativeEvent }) => {
        if (nativeEvent.state === State.ACTIVE || nativeEvent.state === State.END) {
          handleSeek({ nativeEvent });
        }
      }}
    >
      <View style={styles.container}>
        <View style={styles.trackContainer}>
          <View style={styles.track} />
          <Animated.View
            style={[
              styles.progress,
              {
                width: progressPercent,
              },
            ]}
          />
          <Animated.View
            style={[
              styles.thumb,
              {
                left: progressPercent,
              },
            ]}
          />
        </View>
      </View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 40,
    justifyContent: 'center',
  },
  trackContainer: {
    height: 4,
    backgroundColor: Colors.divider,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  track: {
    flex: 1,
    backgroundColor: Colors.divider,
    borderRadius: BorderRadius.full,
  },
  progress: {
    position: 'absolute',
    height: 4,
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
  },
  thumb: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    top: -4,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 5,
  },
});

export default ProgressBar;
