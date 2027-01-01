import { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../../components/ScreenHeader';
import { useLooksStore } from '../../hooks/useLooksStore';
import { colors, spacing, radii, shadows } from '../../constants/theme';

export default function LookDetail() {
  const { id } = useLocalSearchParams();
  const { getLook, getCollection, updateLook, removeLook } = useLooksStore();
  const look = getLook(id);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(look?.title ?? '');

  if (!look) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Look not found" />
      </View>
    );
  }

  const collection = look.collectionId ? getCollection(look.collectionId) : null;

  const handleSaveTitle = () => {
    updateLook(look.id, { title: title.trim() || look.title });
    setEditing(false);
  };

  const handleDelete = () => {
    Alert.alert('Delete look', 'This can\u2019t be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          removeLook(look.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Look"
        right={
          <TouchableOpacity onPress={handleDelete} hitSlop={12}>
            <Ionicons name="trash-outline" size={22} color={colors.pink} />
          </TouchableOpacity>
        }
      />

      <Image source={look.source} style={styles.image} />

      <View style={styles.infoCard}>
        {editing ? (
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={handleSaveTitle}
            onBlur={handleSaveTitle}
            autoFocus
          />
        ) : (
          <TouchableOpacity onPress={() => setEditing(true)} style={styles.titleRow}>
            <Text style={styles.title}>{look.title}</Text>
            <Ionicons name="pencil-outline" size={16} color={colors.text.muted} />
          </TouchableOpacity>
        )}

        <Text style={styles.date}>{look.date}</Text>

        {collection ? (
          <View style={styles.collectionPill}>
            <Ionicons name="folder-outline" size={14} color={colors.accent} />
            <Text style={styles.collectionText}>{collection.name}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 420,
  },
  infoCard: {
    margin: spacing.xl,
    marginTop: -spacing.xxl,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.xl,
    ...shadows.card,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.xs,
  },
  date: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  collectionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceTint,
    borderRadius: radii.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginTop: spacing.lg,
  },
  collectionText: {
    fontSize: 13,
    color: colors.accent,
    fontWeight: '600',
  },
});
