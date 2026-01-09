import type { TextInputProps as RNTextInputProps } from 'react-native';
import type { TextInputProps as PaperTextInputProps } from 'react-native-paper';

export interface Props extends Omit<PaperTextInputProps, 'mode'> {
  error?: string;
  helperText?: string;
  variant?: 'outlined' | 'flat';
}


