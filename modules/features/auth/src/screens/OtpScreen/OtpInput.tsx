import { TranslationNamespaces } from '@modules/localization';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useFormContext } from 'react-hook-form';
import type { FormValues } from './types';
import styles from './styles';

const OTP_LENGTH = 6;

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const theme = useAppTheme();
  const { setValue, watch, trigger } = useFormContext<FormValues>();
  const otpValue = watch('otp') || '';
  const inputRefs = React.useRef<(TextInput | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = React.useState<number>(0);

  // Auto-focus first input when component mounts
  React.useEffect(() => {
    const timer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Update form value when OTP changes
  React.useEffect(() => {
    const otpDigits = otpValue.split('').slice(0, OTP_LENGTH).join('');
    if (otpDigits !== otpValue) {
      setValue('otp', otpDigits, { shouldValidate: true });
    }
  }, [otpValue, setValue]);

  // Auto-submit when all 6 digits are entered (handled by Form component)
  React.useEffect(() => {
    if (otpValue.length === OTP_LENGTH) {
      // Blur the last input to trigger validation
      inputRefs.current[OTP_LENGTH - 1]?.blur();
    }
  }, [otpValue]);

  const handleChangeText = React.useCallback(
    (text: string, index: number) => {
      // Only allow digits
      const digit = text.replace(/[^0-9]/g, '').slice(0, 1);
      
      if (digit) {
        // Update the OTP value
        const currentOtp = otpValue.split('');
        currentOtp[index] = digit;
        const newOtp = currentOtp.join('').slice(0, OTP_LENGTH);
        setValue('otp', newOtp, { shouldValidate: false });

        // Move to next input if available
        if (index < OTP_LENGTH - 1) {
          inputRefs.current[index + 1]?.focus();
          setFocusedIndex(index + 1);
        } else {
          // Last digit entered, blur to trigger auto-submit
          inputRefs.current[index]?.blur();
        }
      } else {
        // Handle backspace - clear current and move to previous
        const currentOtp = otpValue.split('');
        currentOtp[index] = '';
        const newOtp = currentOtp.join('').slice(0, index);
        setValue('otp', newOtp, { shouldValidate: false });
        
        if (index > 0) {
          inputRefs.current[index - 1]?.focus();
          setFocusedIndex(index - 1);
        }
      }
    },
    [otpValue, setValue],
  );

  const handleKeyPress = React.useCallback(
    (e: any, index: number) => {
      if (e.nativeEvent.key === 'Backspace' && !otpValue[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        setFocusedIndex(index - 1);
      }
    },
    [otpValue],
  );

  const handleFocus = React.useCallback((index: number) => {
    setFocusedIndex(index);
  }, []);

  const handleContainerPress = React.useCallback(() => {
    // Focus the first empty input or the last input
    const firstEmptyIndex = otpValue.length < OTP_LENGTH ? otpValue.length : OTP_LENGTH - 1;
    inputRefs.current[firstEmptyIndex]?.focus();
    setFocusedIndex(firstEmptyIndex);
  }, [otpValue]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={handleContainerPress}
      style={styles.otpContainer}
    >
      <View style={styles.otpInputsRow}>
        {Array.from({ length: OTP_LENGTH }).map((_, index) => {
          const digit = otpValue[index] || '';
          const isFocused = focusedIndex === index;
          
          return (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={[
                styles.otpInput,
                {
                  borderColor: isFocused
                    ? theme.colors.primary
                    : digit
                    ? theme.colors.primary
                    : theme.colors.outline,
                  color: theme.colors.onSurface,
                  backgroundColor: theme.colors.surface,
                },
              ]}
              value={digit}
              onChangeText={text => handleChangeText(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              onFocus={() => handleFocus(index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
              autoComplete="off"
              textContentType="none"
            />
          );
        })}
      </View>
    </TouchableOpacity>
  );
});
