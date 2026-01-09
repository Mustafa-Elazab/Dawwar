import { Button as PaperButton } from 'react-native-paper';
import { ActivityIndicator } from 'react-native-paper';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { TouchableOpacity } from 'react-native';
import styles from './styles';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const {
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    fullWidth = false,
    style,
    icon,
    iconPosition = 'left',
  } = props;

  const getMode = () => {
    if (variant === 'outline') return 'outlined';
    if (variant === 'text') return 'text';
    return 'contained';
  };

  return (
    <PaperButton
      mode={getMode()}
      onPress={onPress}
      disabled={disabled || loading}
      loading={loading}
      icon={icon && !loading ? icon : undefined}
      style={[
        styles.button,
        fullWidth && styles.fullWidth,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      contentStyle={styles.content}
    >
      {title}
    </PaperButton>
  );
});

