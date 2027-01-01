import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import {
  GRADIENT_LINE,
  HANGER_PATH,
  LOGO_HEIGHT,
  LOGO_WIDTH,
  WIRE_WIDTH,
  WORDMARK_PATH,
} from '../constants/brandMark';
import { colors } from '../constants/theme';

const WIDTH_FOR = { small: 168, large: 260 };
const SPIN_MS = 1800;
const REST_MS = 2500;

function Wire({ d, gradientId }) {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
      <Defs>
        <LinearGradient id={gradientId} gradientUnits="userSpaceOnUse" {...GRADIENT_LINE}>
          <Stop offset="0" stopColor={colors.pink} />
          <Stop offset="1" stopColor={colors.purple} />
        </LinearGradient>
      </Defs>
      <Path
        d={d}
        stroke={`url(#${gradientId})`}
        strokeWidth={WIRE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

// The hanger turns on its hook around the still wordmark, then rests joined to it.
export default function Logo({ size = 'small' }) {
  const width = WIDTH_FOR[size];
  const height = width * (LOGO_HEIGHT / LOGO_WIDTH);
  const rotation = useSharedValue(0);

  useEffect(() => {
    const spin = withTiming(360, { duration: SPIN_MS, easing: Easing.inOut(Easing.cubic) });
    rotation.set(withRepeat(withDelay(REST_MS, spin), -1));
    return () => cancelAnimation(rotation);
  }, [rotation]);

  const hangerStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 900 }, { rotateY: `${rotation.get()}deg` }],
  }));

  return (
    <View accessible accessibilityRole="image" accessibilityLabel="myLooks" style={{ width, height }}>
      <Animated.View style={[StyleSheet.absoluteFill, hangerStyle]}>
        <Wire d={HANGER_PATH} gradientId="hangerWire" />
      </Animated.View>
      <Wire d={WORDMARK_PATH} gradientId="wordmarkWire" />
    </View>
  );
}
