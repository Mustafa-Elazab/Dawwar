import { TextInput } from '@modules/components';
import * as React from 'react';
import { IconButton } from 'react-native-paper';
import { TextInput as PaperTextInput } from 'react-native-paper';
import { useAppTheme } from '@modules/theme';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { onClear, debounceMs = 300, onChangeText, value, ...restProps } = props;
  const theme = useAppTheme();
  const [debouncedValue, setDebouncedValue] = React.useState(value || '');
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  React.useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setDebouncedValue(value || '');
      if (onChangeText) {
        onChangeText(debouncedValue);
      }
    }, debounceMs);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, debounceMs, onChangeText, debouncedValue]);

  const handleClear = () => {
    if (onChangeText) {
      onChangeText('');
    }
    if (onClear) {
      onClear();
    }
  };

  return (
    <TextInput
      {...restProps}
      value={value}
      onChangeText={onChangeText}
      left={<PaperTextInput.Icon icon="magnify" />}
      right={
        value ? (
          <IconButton
            icon="close-circle"
            size={20}
            iconColor={theme.colors.onSurfaceVariant}
            onPress={handleClear}
          />
        ) : undefined
      }
      placeholder="Search..."
    />
  );
});

