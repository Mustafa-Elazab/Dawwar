import * as React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useAppSelector } from '@modules/store';
import BusinessOwnerFields from './BusinessOwnerFields';
import CustomerFields from './CustomerFields';
import DriverFields from './DriverFields';
import EmailInput from './EmailInput';
import NameInput from './NameInput';
import RegisterButton from './RegisterButton';
import type { FormValues } from './types';

export default React.memo(() => {
  const userType = useAppSelector(state => state.auth.userType);

  // #region Form
  const formMethods = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      address: '',
      licenseNumber: '',
      vehicleType: '',
      businessName: '',
      businessType: '',
      taxId: '',
    },
  });
  // #endregion

  // #region UI
  return (
    <FormProvider {...formMethods}>
      <NameInput />
      <EmailInput />
      {userType === 'customer' && <CustomerFields />}
      {userType === 'driver' && <DriverFields />}
      {userType === 'business_owner' && <BusinessOwnerFields />}
      <RegisterButton />
    </FormProvider>
  );
  // #endregion
});


