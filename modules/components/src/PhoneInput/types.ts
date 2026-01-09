import type { Props as TextInputProps } from '../TextInput/types';

export interface Props extends Omit<TextInputProps, 'keyboardType'> {
  countryCode?: string;
  defaultCountry?: 'EG';
}


