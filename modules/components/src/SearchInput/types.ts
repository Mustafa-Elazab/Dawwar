import type { Props as TextInputProps } from '../TextInput/types';

export interface Props extends Omit<TextInputProps, 'left' | 'right'> {
  onClear?: () => void;
  debounceMs?: number;
}


