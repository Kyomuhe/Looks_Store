import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import profile from '../../assets/images/profile.png';
import Logo from '../../components/Logo';
import SearchBar from '../../components/ui/SearchBar';
import StatTile from '../../components/ui/StatTile';
import SectionHeader from '../../components/ui/SectionHeader';
import LookCard from '../../components/LookCard';
import { useLooksStore } from '../../hooks/useLooksStore';
import { colors, spacing } from '../../constants/theme';

export default function Index() {
  const { looks, collections } = useLooksStore();
  const recentLooks = looks.slice(0, 4);
  const outfitDays = new Set(looks.map((look) => look.date)).size;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.textContainer}>
          <Logo size="small" />
          <Text style={styles.subtitle}>Your style, your story</Text>
        </View>

        <TouchableOpacity>
          <Image source={profile} style={styles.profileImage} />
        </TouchableOpacity>
      </View>

      <SearchBar placeholder="Search your looks..." onFilterPress={() => {}} />

      <View style={styles.statsContainer}>
        <StatTile icon="sparkles" value={looks.length} label="Total Looks" />
        <StatTile icon="trending-up" value={outfitDays} label="Outfit Days" />
        <StatTile icon="book-outline" value={collections.length} label="Collections" />
      </View>

      <SectionHeader
        title="Recent Looks"
        actionLabel="View All"
        onActionPress={() => router.push('/allLooks')}
      />

      <View style={styles.gridContainer}>
        {recentLooks.map((look) => (
          <View key={look.id} style={styles.gridItem}>
            <LookCard
              imageSource={look.source}
              title={look.title}
              date={look.date}
              onPress={() => router.push(`/look/${look.id}`)}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
  },
  header: {
    marginTop: 40,
    marginBottom: spacing.xxl + 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    gap: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
  },
});
