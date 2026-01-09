import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '../RandomUtils';

export interface Business {
  id: string;
  name: string;
  image: string;
  category: string;
  rating: number;
  distance: string;
  deliveryTime: string;
  description?: string;
}

const getLogMessage = (message: string) => `## mockBusinessApi:: ${message}`;

export const mockBusinessApi = {
  getBusinesses: async (params?: { category?: string; search?: string }): Promise<Business[]> => {
    console.info(getLogMessage('getBusinesses'), params);

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(5, 15);
        const businesses: Business[] = Array.from({ length: count }).map(() => ({
          id: faker.string.uuid(),
          name: faker.company.name(),
          image: `https://picsum.photos/400/300?random=${faker.number.int({ min: 1, max: 1000 })}`,
          category: params?.category || faker.commerce.department(),
          rating: Number(faker.number.float({ min: 3, max: 5, fractionDigits: 1 }).toFixed(1)),
          distance: `${randomIntFromInterval(1, 10)} km`,
          deliveryTime: `${randomIntFromInterval(15, 60)} min`,
          description: faker.lorem.sentence(),
        }));

        // Filter by category if provided
        let filtered = businesses;
        if (params?.category) {
          filtered = businesses.filter((b) => b.category === params.category);
        }

        // Filter by search if provided
        if (params?.search) {
          filtered = filtered.filter((b) =>
            b.name.toLowerCase().includes(params.search!.toLowerCase()),
          );
        }

        resolve(filtered);
      }, randomIntFromInterval(500, 1500));
    });
  },

  getBusinessById: async (id: string): Promise<Business | null> => {
    console.info(getLogMessage('getBusinessById'), id);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id,
          name: faker.company.name(),
          image: `https://picsum.photos/400/300?random=${faker.number.int({ min: 1, max: 1000 })}`,
          category: faker.commerce.department(),
          rating: Number(faker.number.float({ min: 3, max: 5, fractionDigits: 1 }).toFixed(1)),
          distance: `${randomIntFromInterval(1, 10)} km`,
          deliveryTime: `${randomIntFromInterval(15, 60)} min`,
          description: faker.lorem.paragraph(),
        });
      }, randomIntFromInterval(300, 800));
    });
  },
};

