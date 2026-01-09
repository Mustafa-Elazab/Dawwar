import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '../RandomUtils';

export interface Category {
  id: string;
  name: string;
  image?: string;
  icon?: string;
}

const getLogMessage = (message: string) => `## mockCategoryApi:: ${message}`;

const categoryIcons = [
  'food',
  'coffee',
  'shopping',
  'local-grocery-store',
  'restaurant',
  'fastfood',
  'cake',
  'local-pizza',
];

export const mockCategoryApi = {
  getCategories: async (): Promise<Category[]> => {
    console.info(getLogMessage('getCategories'));

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(8, 15);
        const categories: Category[] = Array.from({ length: count }).map((_, index) => ({
          id: faker.string.uuid(),
          name: faker.commerce.department(),
          image: `https://picsum.photos/200/200?random=${faker.number.int({ min: 1, max: 1000 })}`,
          icon: categoryIcons[index % categoryIcons.length],
        }));

        resolve(categories);
      }, randomIntFromInterval(300, 800));
    });
  },
};

