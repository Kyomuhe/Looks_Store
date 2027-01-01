import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, shadows } from '../../constants/theme';

export default function SearchBar({ placeholder, value, onChangeText, onFilterPress }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={22} color={colors.text.muted} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        value={value}
        onChangeText={onChangeText}
      />
      {onFilterPress ? (
        <TouchableOpacity onPress={onFilterPress} hitSlop={8}>
          <Ionicons name="filter-outline" size={22} color={colors.text.muted} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: 6,
    ...shadows.card,
  },
  icon: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.text.primary,
  },
});
