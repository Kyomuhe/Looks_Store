import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import ScreenHeader from '../../components/ScreenHeader';
import LookCard from '../../components/LookCard';
import { useLooksStore } from '../../hooks/useLooksStore';
import { colors, spacing } from '../../constants/theme';

export default function CollectionDetail() {
  const { id } = useLocalSearchParams();
  const { getCollection, getLooksByCollection } = useLooksStore();
  const collection = getCollection(id);
  const looks = getLooksByCollection(id);

  return (
    <View style={styles.container}>
      <ScreenHeader title={collection?.name ?? 'Collection'} />

      <ScrollView contentContainerStyle={styles.content}>
        {looks.length === 0 ? (
          <Text style={styles.empty}>No looks in this collection yet.</Text>
        ) : (
          <View style={styles.gridContainer}>
            {looks.map((look) => (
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
        )}
      </ScrollView>
    </View>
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
  },
  empty: {
    textAlign: 'center',
    color: colors.text.secondary,
    marginTop: spacing.xxl,
  },
});
