import { Screen, ScrollContainer } from '@modules/components';
import * as React from 'react';
import { View } from 'react-native';
import Header from './Header';
import useUserTypeSelection from './useUserTypeSelection';
import UserTypeCard from './UserTypeCard';
import styles from './styles';

export default React.memo(() => {
  const { selectedType, onUserTypeSelect } = useUserTypeSelection();

  return (
    <Screen>
      <ScrollContainer
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
      >
        <Header />
        <View style={styles.cardsContainer}>
          <UserTypeCard
            userType="customer"
            isSelected={selectedType === 'customer'}
            onPress={() => onUserTypeSelect('customer')}
          />
          <UserTypeCard
            userType="driver"
            isSelected={selectedType === 'driver'}
            onPress={() => onUserTypeSelect('driver')}
          />
          <UserTypeCard
            userType="business_owner"
            isSelected={selectedType === 'business_owner'}
            onPress={() => onUserTypeSelect('business_owner')}
          />
        </View>
      </ScrollContainer>
    </Screen>
  );
});


