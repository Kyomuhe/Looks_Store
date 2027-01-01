import { Text, View, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import FAB from "../../components/ui/FAB";
import { useLooksStore } from "../../hooks/useLooksStore";
import { formatRelativeDate } from "../../utils/formatDate";
import { colors, spacing, radii, typography } from "../../constants/theme";

function groupByDate(looks) {
  const byDate = new Map();
  looks.forEach((look) => {
    const group = byDate.get(look.date) ?? [];
    group.push(look);
    byDate.set(look.date, group);
  });
  return [...byDate.entries()]
    .sort(([a], [b]) => new Date(b) - new Date(a))
    .map(([date, groupLooks]) => ({ date, looks: groupLooks }));
}

export default function AllLooks() {
  const { looks } = useLooksStore();
  const looksByDate = groupByDate(looks);

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={typography.title}>All Looks</Text>
        </View>

        {looksByDate.map((section) => (
          <View key={section.date} style={styles.dateSection}>
            <Text style={styles.dateHeader}>{formatRelativeDate(section.date)}</Text>

            <View style={styles.gridContainer}>
              {section.looks.map((look) => (
                <TouchableOpacity
                  key={look.id}
                  style={styles.gridItem}
                  onPress={() => router.push(`/look/${look.id}`)}
                >
                  <Image source={look.source} style={styles.thumbnail} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <FAB onPress={() => router.push('/look/new')}>
        <Ionicons name="camera" size={28} color={colors.text.inverse} />
      </FAB>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    marginTop: 50,
    marginBottom: spacing.xl,
    paddingHorizontal: 15,
  },
  dateSection: {
    marginBottom: spacing.xl,
  },
  dateHeader: {
    ...typography.label,
    fontWeight: '600',
    marginBottom: spacing.sm,
    paddingHorizontal: 15,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  gridItem: {
    width: '24.5%',
    aspectRatio: 1,
    borderRadius: radii.sm,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
