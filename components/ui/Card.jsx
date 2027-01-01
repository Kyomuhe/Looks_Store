import { View, StyleSheet } from 'react-native';
import { colors, radii, shadows } from '../../constants/theme';

export default function Card({ children, style, noPadding }) {
  return <View style={[styles.card, !noPadding && styles.padding, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    ...shadows.card,
  },
  padding: {
    padding: 12,
  },
});
