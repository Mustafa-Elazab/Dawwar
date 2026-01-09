import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '../RandomUtils';
import type { OrderStatus } from '@modules/components';

export interface Order {
  id: string;
  businessName: string;
  items: string[];
  total: number;
  status: OrderStatus;
  orderDate: string;
  deliveryAddress?: string;
}

const getLogMessage = (message: string) => `## mockOrderApi:: ${message}`;

const statuses: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'on_the_way',
  'delivered',
  'cancelled',
];

export const mockOrderApi = {
  getOrders: async (params?: { status?: OrderStatus }): Promise<Order[]> => {
    console.info(getLogMessage('getOrders'), params);

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(5, 20);
        const orders: Order[] = Array.from({ length: count }).map(() => ({
          id: faker.string.alphanumeric(8).toUpperCase(),
          businessName: faker.company.name(),
          items: Array.from({ length: randomIntFromInterval(1, 5) }).map(() =>
            faker.commerce.productName(),
          ),
          total: Number(faker.commerce.price({ min: 10, max: 200 })),
          status: params?.status || statuses[randomIntFromInterval(0, statuses.length - 1)],
          orderDate: faker.date.recent({ days: 30 }).toLocaleDateString(),
          deliveryAddress: faker.location.streetAddress(),
        }));

        // Filter by status if provided
        const filtered = params?.status
          ? orders.filter((o) => o.status === params.status)
          : orders;

        resolve(filtered);
      }, randomIntFromInterval(500, 1500));
    });
  },

  getOrderById: async (id: string): Promise<Order | null> => {
    console.info(getLogMessage('getOrderById'), id);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id,
          businessName: faker.company.name(),
          items: Array.from({ length: randomIntFromInterval(1, 5) }).map(() =>
            faker.commerce.productName(),
          ),
          total: Number(faker.commerce.price({ min: 10, max: 200 })),
          status: statuses[randomIntFromInterval(0, statuses.length - 1)],
          orderDate: faker.date.recent({ days: 30 }).toLocaleDateString(),
          deliveryAddress: faker.location.streetAddress(),
        });
      }, randomIntFromInterval(300, 800));
    });
  },
};

