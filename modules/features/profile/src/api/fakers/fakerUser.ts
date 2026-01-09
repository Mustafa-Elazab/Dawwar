import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '@modules/utils';
import type { User, ApiRequest } from '@modules/core';
import { UserLocalStorage } from '@modules/features-profile';

const getLogMessage = (message: string) => `## fakers::fakerUser:: ${message}`;

const user: User = {
  id: faker.number.int(),
  name: faker.person.fullName(),
  email: faker.internet.email(),
  phone: faker.phone.number({ style: 'international' }),
};

const fakerUser = {
  getUserDetails: (): Promise<User> => {
    console.info(getLogMessage('getUserDetails'));

    return new Promise(res => {
      // Try to get stored user data to preserve userType and other registration data
      const storedUser = UserLocalStorage.getUser();
      
      setTimeout(
        () => {
          // If we have stored user data, use it (preserves userType and registration data)
          // Otherwise, return the default fake user
          if (storedUser) {
            console.info(getLogMessage('Returning stored user data'), storedUser);
            res(storedUser);
          } else {
            res(user);
          }
        },
        randomIntFromInterval(100, 1000),
      );
    });
  },
  updateUserProfile: (request: ApiRequest<FormData, number>): Promise<User> => {
    console.info(getLogMessage('updateUserProfile'), request);

    return new Promise(res =>
      setTimeout(
        () => {
          res(user);
        },
        randomIntFromInterval(100, 1000),
      ),
    );
  },
};

export default fakerUser;
