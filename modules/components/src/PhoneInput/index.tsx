import { TextInput } from '@modules/components';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { countryCode = '+20', defaultCountry = 'EG', ...restProps } = props;

  return (
    <View style={styles.container}>
      <View style={styles.countryCodeContainer}>
        <Text variant="bodyLarge" style={styles.countryCode}>
          {countryCode}
        </Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          {...restProps}
          keyboardType="phone-pad"
          maxLength={11}
          style={styles.input}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCodeContainer: {
    paddingRight: 8,
    justifyContent: 'center',
  },
  countryCode: {
    fontWeight: '600',
  },
  inputContainer: {
    flex: 1,
  },
  input: {
    flex: 1,
  },
});

