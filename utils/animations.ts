import Animated, {
  Easing,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

export const animationConfig = {
  timing: {
    duration: 300,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  },
  spring: {
    damping: 10,
    mass: 1,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

export const interpolateValue = (
  animatedValue: any,
  inputRange: number[],
  outputRange: number[],
  extrapolate = Extrapolate.CLAMP
) => {
  return interpolate(animatedValue, inputRange, outputRange, extrapolate);
};

export const createScaleAnimation = (
  animatedValue: any,
  minScale: number = 0.95,
  maxScale: number = 1
) => {
  return interpolateValue(animatedValue, [0, 1], [minScale, maxScale]);
};
