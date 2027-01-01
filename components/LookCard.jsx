import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors, radii, spacing, shadows } from '../constants/theme';

export default function LookCard({ imageSource, title, date, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={imageSource} style={styles.image} />
      {title ? (
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      ) : null}
      {date ? <Text style={styles.date}>{date}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  image: {
    width: '100%',
    height: 200,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: spacing.sm,
    textAlign: 'center',
    color: colors.pink,
  },
  date: {
    textAlign: 'center',
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    fontSize: 11,
  },
});
