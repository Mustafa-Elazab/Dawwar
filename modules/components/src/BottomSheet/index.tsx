import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Text } from 'react-native-paper';
import { IconButton } from 'react-native-paper';
import type { Props } from './types';

// Simplified BottomSheet - in production, use @gorhom/bottom-sheet for better performance
export default React.memo((props: Props) => {
  const { visible, onDismiss, children, title, style } = props;
  const theme = useAppTheme();

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onDismiss}
    >
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.container,
                { backgroundColor: theme.colors.surface },
                style,
              ]}
            >
              <View style={styles.header}>
                {title && (
                  <Text variant="titleLarge" style={styles.title}>
                    {title}
                  </Text>
                )}
                <IconButton icon="close" size={24} onPress={onDismiss} />
              </View>
              <View style={styles.content}>{children}</View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontWeight: '600',
    flex: 1,
  },
  content: {
    padding: 16,
  },
});

