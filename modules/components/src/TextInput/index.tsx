import { TextInput as PaperTextInput } from 'react-native-paper';
import * as React from 'react';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { error, helperText, variant = 'outlined', ...restProps } = props;

  return (
    <PaperTextInput
      mode={variant}
      error={!!error}
      {...restProps}
      helperText={error || helperText}
    />
  );
});


