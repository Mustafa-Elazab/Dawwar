import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Platform, Alert } from 'react-native';
import { IconButton } from 'react-native-paper';
import { Text } from 'react-native-paper';
import type { Props } from './types';

// Mock image picker - in production, use react-native-image-picker
const pickImage = async (
  onImageSelected: (uri: string) => void,
  options?: { compressQuality?: number; maxWidth?: number; maxHeight?: number },
): Promise<void> => {
  // Mock implementation - returns a placeholder image
  // In production, replace with actual image picker library
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock image URI
      const mockUri = 'https://via.placeholder.com/400x400';
      onImageSelected(mockUri);
      resolve();
    }, 300);
  });
};

export default React.memo((props: Props) => {
  const {
    imageUri,
    onImageSelected,
    placeholder = 'Select Image',
    compressQuality = 0.8,
    maxWidth = 800,
    maxHeight = 800,
    style,
    imageStyle,
  } = props;
  const theme = useAppTheme();

  const handlePickImage = async () => {
    try {
      await pickImage(onImageSelected, { compressQuality, maxWidth, maxHeight });
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
      console.error('ImagePicker error:', error);
    }
  };

  const handleRemoveImage = () => {
    onImageSelected('');
  };

  return (
    <View style={[styles.container, style]}>
      {imageUri ? (
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUri }} style={[styles.image, imageStyle]} />
          <IconButton
            icon="close-circle"
            size={24}
            iconColor={theme.colors.error}
            style={styles.removeButton}
            onPress={handleRemoveImage}
          />
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.placeholder, { borderColor: theme.colors.outline }]}
          onPress={handlePickImage}
          activeOpacity={0.7}
        >
          <IconButton icon="camera" size={32} iconColor={theme.colors.primary} />
          <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
            {placeholder}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  placeholder: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

