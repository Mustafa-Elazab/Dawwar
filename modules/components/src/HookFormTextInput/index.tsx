import { TextInput } from 'react-native-paper';
import * as React from 'react';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type { Props } from './types';

function HookFormTextInput<T extends FieldValues>(props: Readonly<Props<T>>) {
  // #region Variables
  const { name, rules, textInputProps } = props;
  // #endregion

  // #region Form
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  const errorMessage = errors[name]?.message;
  // #endregion

  // #region UI
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
          error={Boolean(errorMessage)}
          helperText={
            errorMessage && typeof errorMessage === 'string'
              ? errorMessage
              : undefined
          }
          onBlur={onBlur}
          onChangeText={onChange}
          value={value}
          {...textInputProps}
        />
      )}
    />
  );
  // #endregion
}

export default React.memo(HookFormTextInput);
