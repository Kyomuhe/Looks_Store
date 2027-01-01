import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, shadows } from '../../constants/theme';

export default function StatTile({ icon, value, label }) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={20} color={colors.accent} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 10,
    alignItems: 'center',
    ...shadows.card,
  },
  value: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: 13,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
