import { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../../components/ScreenHeader';
import { useLooksStore } from '../../hooks/useLooksStore';
import { colors, spacing, radii, shadows, typography } from '../../constants/theme';

export default function NewLook() {
  const { collections, addLook } = useLooksStore();
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState('');
  const [collectionId, setCollectionId] = useState(null);

  const pickFromCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Camera access needed', 'Allow camera access to take a photo of your look.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8, allowsEditing: true });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const pickFromLibrary = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photo access needed', 'Allow photo access to choose a look from your library.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.8, allowsEditing: true });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!image) return;
    addLook({
      source: { uri: image },
      title: title.trim() || 'Untitled Look',
      collectionId,
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Add a Look" />

      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.imagePicker} onPress={pickFromCamera} activeOpacity={0.85}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="camera" size={36} color={colors.accent} />
              <Text style={styles.placeholderText}>Take a photo</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={pickFromLibrary} style={styles.libraryLink}>
          <Ionicons name="images-outline" size={16} color={colors.accent} />
          <Text style={styles.libraryLinkText}>Choose from library instead</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Name this look"
          placeholderTextColor={colors.text.muted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Add to a collection (optional)</Text>
        <View style={styles.chipRow}>
          {collections.map((collection) => {
            const selected = collection.id === collectionId;
            return (
              <TouchableOpacity
                key={collection.id}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => setCollectionId(selected ? null : collection.id)}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {collection.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.saveButton, !image && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!image}
        >
          <Text style={styles.saveButtonText}>Save Look</Text>
        </TouchableOpacity>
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
  imagePicker: {
    width: '100%',
    height: 280,
    borderRadius: radii.xl,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  placeholderText: {
    color: colors.text.secondary,
    fontSize: 15,
  },
  libraryLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  libraryLinkText: {
    color: colors.accent,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text.primary,
    marginTop: spacing.xl,
    ...shadows.card,
  },
  label: {
    ...typography.label,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.round,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    color: colors.text.secondary,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: colors.text.inverse,
  },
  saveButton: {
    backgroundColor: colors.pink,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: '700',
  },
});
