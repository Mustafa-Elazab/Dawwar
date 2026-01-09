import { Screen, ScrollContainer, Button, ImagePicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Icon, TextInput, Switch } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { BusinessStackScreenProps } from '../../navigation';
import { useAppDispatch } from '@modules/store';
import { addMenuItem } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

// Simple UUID generator
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<BusinessStackScreenProps<'addMenuItem'>['route']>();
  const navigation = useNavigation<BusinessStackScreenProps<'addMenuItem'>['navigation']>();
  const { categoryId } = route.params || {};
  const dispatch = useAppDispatch();

  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [category, setCategory] = React.useState(categoryId || '');
  const [available, setAvailable] = React.useState(true);
  const [imageUri, setImageUri] = React.useState<string | undefined>();

  const handleSave = () => {
    if (!name.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Name Required',
        text2: 'Please enter item name',
      });
      return;
    }

    if (!price.trim() || isNaN(Number(price)) || Number(price) <= 0) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Price',
        text2: 'Please enter a valid price',
      });
      return;
    }

    if (!category.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Category Required',
        text2: 'Please enter category',
      });
      return;
    }

    dispatch(
      addMenuItem({
        categoryId: category,
        item: {
          id: generateId(),
          name: name.trim(),
          description: description.trim() || undefined,
          price: Number(price),
          image: imageUri,
          category: category.trim(),
          available,
        },
      }),
    );

    Toast.show({
      type: 'success',
      text1: 'Item Added',
      text2: 'Item has been added to menu',
    });

    navigation.goBack();
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Add Menu Item
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <ImagePicker
          imageUri={imageUri}
          onImageSelected={setImageUri}
          style={styles.imagePicker}
        />

        <TextInput
          mode="outlined"
          label="Item Name *"
          placeholder="Enter item name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput
          mode="outlined"
          label="Description"
          placeholder="Enter item description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        <TextInput
          mode="outlined"
          label="Price (EGP) *"
          placeholder="0.00"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          style={styles.input}
        />

        <TextInput
          mode="outlined"
          label="Category *"
          placeholder="Enter category"
          value={category}
          onChangeText={setCategory}
          style={styles.input}
        />

        <View style={styles.availableSection}>
          <View style={styles.availableContent}>
            <Icon source="check-circle" size={20} color={theme.colors.primary} />
            <Text style={[styles.availableLabel, { color: theme.colors.onSurface }]}>
              Available
            </Text>
          </View>
          <Switch value={available} onValueChange={setAvailable} />
        </View>

        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.saveButton}
          icon="check"
          disabled={!name.trim() || !price.trim() || !category.trim()}
        >
          Add Item
        </Button>
      </ScrollContainer>
    </Screen>
  );
});

