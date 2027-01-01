import { useMemo, useState } from 'react';
import { Text, View, StyleSheet, ScrollView, Modal, TextInput, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import SearchBar from '../../components/ui/SearchBar';
import CollectionCard from '../../components/CollectionCard';
import FAB from '../../components/ui/FAB';
import { useLooksStore } from '../../hooks/useLooksStore';
import { colors, spacing, radii, typography, shadows } from '../../constants/theme';

export default function Collections() {
  const { collections, looks, addCollection } = useLooksStore();
  const [query, setQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  const filteredCollections = useMemo(
    () => collections.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [collections, query]
  );

  const countFor = (collectionId) => looks.filter((look) => look.collectionId === collectionId).length;

  const handleCreate = () => {
    const name = newName.trim();
    if (!name) return;
    addCollection(name);
    setNewName('');
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={typography.title}>Collections</Text>
          <Text style={styles.subtitle}>Create folders to organise your looks</Text>
        </View>

        <SearchBar
          placeholder="Search collections..."
          value={query}
          onChangeText={setQuery}
        />

        <View style={styles.gridContainer}>
          {filteredCollections.map((collection) => (
            <CollectionCard
              key={collection.id}
              name={collection.name}
              cover={collection.cover}
              count={countFor(collection.id)}
              onPress={() => router.push(`/collections/${collection.id}`)}
            />
          ))}
        </View>
      </ScrollView>

      <FAB onPress={() => setModalVisible(true)}>
        <Text style={styles.fabIcon}>+</Text>
      </FAB>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={typography.heading}>New Collection</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Collection name"
              placeholderTextColor={colors.text.muted}
              value={newName}
              onChangeText={setNewName}
              autoFocus
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setNewName('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.modalCancel}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={handleCreate}>
                <Text style={styles.modalCreate}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
    padding: 15,
  },
  header: {
    marginTop: 50,
    marginBottom: spacing.lg,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  fabIcon: {
    fontSize: 32,
    color: colors.text.inverse,
    fontWeight: '300',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.xl,
    ...shadows.card,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
    fontSize: 16,
    color: colors.text.primary,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  modalButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  modalCancel: {
    color: colors.text.secondary,
    fontSize: 16,
  },
  modalCreate: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '700',
  },
});
