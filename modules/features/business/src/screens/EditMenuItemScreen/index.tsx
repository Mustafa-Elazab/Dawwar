import { Screen, ScrollContainer, Button, ImagePicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon, TextInput, Switch } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { BusinessStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateMenuItem } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<BusinessStackScreenProps<'editMenuItem'>['route']>();
  const navigation = useNavigation<BusinessStackScreenProps<'editMenuItem'>['navigation']>();
  const { itemId } = route.params;
  const dispatch = useAppDispatch();
  const menu = useAppSelector(state => state.business.menu);
  
  const item = React.useMemo(() => {
    for (const category of menu) {
      const found = category.items.find(i => i.id === itemId);
      if (found) return found;
    }
    return null;
  }, [menu, itemId]);

  const [name, setName] = React.useState(item?.name || '');
  const [description, setDescription] = React.useState(item?.description || '');
  const [price, setPrice] = React.useState(item?.price.toString() || '');
  const [category, setCategory] = React.useState(item?.category || '');
  const [available, setAvailable] = React.useState(item?.available ?? true);
  const [imageUri, setImageUri] = React.useState<string | undefined>(item?.image);

  React.useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description || '');
      setPrice(item.price.toString());
      setCategory(item.category);
      setAvailable(item.available);
      setImageUri(item.image);
    }
  }, [item]);

  if (!item) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            Item not found
          </Text>
        </ScrollContainer>
      </Screen>
    );
  }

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

    dispatch(
      updateMenuItem({
        ...item,
        name: name.trim(),
        description: description.trim() || undefined,
        price: Number(price),
        image: imageUri,
        category: category.trim(),
        available,
      }),
    );

    Toast.show({
      type: 'success',
      text1: 'Item Updated',
      text2: 'Item has been updated successfully',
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
            Edit Menu Item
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
          Update Item
        </Button>
      </ScrollContainer>
    </Screen>
  );
});


