import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radii, spacing, shadows } from '../constants/theme';

export default function CollectionCard({ name, cover, count = 0, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageContainer}>
        {cover ? <Image source={cover} style={styles.image} /> : <View style={styles.placeholder} />}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {count} look{count === 1 ? '' : 's'}
          </Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageContainer: {
    width: '100%',
    height: 120,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceTint,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.round,
  },
  badgeText: {
    color: colors.text.inverse,
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    textAlign: 'center',
    color: colors.text.primary,
  },
});
