import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '../RandomUtils';

export interface Address {
  id: string;
  title: string;
  address: string;
  isDefault: boolean;
  latitude?: number;
  longitude?: number;
}

const getLogMessage = (message: string) => `## mockAddressApi:: ${message}`;

export const mockAddressApi = {
  getAddresses: async (): Promise<Address[]> => {
    console.info(getLogMessage('getAddresses'));

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(2, 5);
        const addresses: Address[] = Array.from({ length: count }).map((_, index) => ({
          id: faker.string.uuid(),
          title: index === 0 ? 'Home' : faker.location.buildingNumber(),
          address: faker.location.streetAddress({ useFullAddress: true }),
          isDefault: index === 0,
          latitude: faker.location.latitude(),
          longitude: faker.location.longitude(),
        }));

        resolve(addresses);
      }, randomIntFromInterval(300, 800));
    });
  },

  getAddressById: async (id: string): Promise<Address | null> => {
    console.info(getLogMessage('getAddressById'), id);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id,
          title: 'Home',
          address: faker.location.streetAddress({ useFullAddress: true }),
          isDefault: true,
          latitude: faker.location.latitude(),
          longitude: faker.location.longitude(),
        });
      }, randomIntFromInterval(200, 500));
    });
  },
};

