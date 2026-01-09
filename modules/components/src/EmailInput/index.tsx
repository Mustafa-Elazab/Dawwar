import { TextInput } from '@modules/components';
import * as React from 'react';
import type { Props as TextInputProps } from '../TextInput/types';

export interface Props extends TextInputProps {}

export default React.memo((props: Props) => {
  return (
    <TextInput
      {...props}
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
    />
  );
});


