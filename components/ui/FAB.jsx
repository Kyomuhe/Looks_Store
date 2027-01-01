import { TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { gradient, radii, shadows } from '../../constants/theme';

export default function FAB({ children, onPress, style }) {
  return (
    <TouchableOpacity style={[styles.wrapper, style]} onPress={onPress} activeOpacity={0.85}>
      <LinearGradient
        colors={gradient.brand}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {children}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    borderRadius: radii.round,
    ...shadows.fab,
  },
  gradient: {
    width: 60,
    height: 60,
    borderRadius: radii.round,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
