import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '@modules/utils';
import type { Business, Category, Order, CreateOrderBody, CreateOrderResponse } from '../types';
import type { ApiRequest } from '@modules/core';
import type { Order as OrderType } from '../../store/order.types';

const getLogMessage = (message: string) => `## fakers::fakerCustomer:: ${message}`;

export const fakerCustomer = {
  getBusinesses: (request?: ApiRequest): Promise<Business[]> => {
    console.info(getLogMessage('getBusinesses'), request);

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(5, 15);
        const businesses: Business[] = Array.from({ length: count }).map(() => ({
          id: faker.string.uuid(),
          name: faker.company.name(),
          image: `https://picsum.photos/400/300?random=${faker.number.int({ min: 1, max: 1000 })}`,
          category: request?.params?.category || faker.commerce.department(),
          rating: Number(faker.number.float({ min: 3, max: 5, fractionDigits: 1 }).toFixed(1)),
          distance: `${randomIntFromInterval(1, 10)} km`,
          deliveryTime: `${randomIntFromInterval(15, 60)} min`,
          description: faker.lorem.sentence(),
        }));

        let filtered = businesses;
        if (request?.params?.category) {
          filtered = businesses.filter((b) => b.category === request.params.category);
        }
        if (request?.params?.search) {
          filtered = filtered.filter((b) =>
            b.name.toLowerCase().includes(request.params!.search!.toLowerCase()),
          );
        }

        resolve(filtered);
      }, randomIntFromInterval(500, 1500));
    });
  },

  getBusinessById: (request: ApiRequest<any, string>): Promise<Business> => {
    console.info(getLogMessage('getBusinessById'), request);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: request.pathVar,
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

  getCategories: (): Promise<Category[]> => {
    console.info(getLogMessage('getCategories'));

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(8, 15);
        const categories: Category[] = Array.from({ length: count }).map((_, index) => ({
          id: faker.string.uuid(),
          name: faker.commerce.department(),
          image: `https://picsum.photos/200/200?random=${faker.number.int({ min: 1, max: 1000 })}`,
          icon: ['food', 'coffee', 'shopping', 'local-grocery-store', 'restaurant', 'fastfood', 'cake', 'local-pizza'][index % 8],
        }));

        resolve(categories);
      }, randomIntFromInterval(300, 800));
    });
  },

  getOrders: (request?: ApiRequest): Promise<Order[]> => {
    console.info(getLogMessage('getOrders'), request);

    return new Promise((resolve) => {
      setTimeout(() => {
        const count = randomIntFromInterval(3, 10);
        const orders: Order[] = Array.from({ length: count }).map(() => ({
          id: faker.string.alphanumeric(8).toUpperCase(),
          businessName: faker.company.name(),
          items: Array.from({ length: randomIntFromInterval(1, 5) }).map(() =>
            faker.commerce.productName(),
          ),
          total: Number(faker.commerce.price({ min: 10, max: 200 })),
          status: ['pending', 'confirmed', 'preparing', 'ready', 'on_the_way', 'delivered', 'cancelled'][randomIntFromInterval(0, 6)] as any,
          orderDate: faker.date.recent({ days: 30 }).toLocaleDateString(),
        }));

        resolve(orders);
      }, randomIntFromInterval(500, 1500));
    });
  },

  createOrder: (request: ApiRequest<CreateOrderBody>): Promise<CreateOrderResponse> => {
    console.info(getLogMessage('createOrder'), request);

    return new Promise((resolve) => {
      setTimeout(() => {
        const now = new Date();
        const estimatedDelivery = new Date(now.getTime() + 45 * 60 * 1000); // 45 minutes

        const order: OrderType = {
          id: faker.string.alphanumeric(8).toUpperCase(),
          businessId: request.body.businessId,
          businessName: faker.company.name(),
          businessImage: `https://picsum.photos/200/200?random=${faker.number.int({ min: 1, max: 1000 })}`,
          businessPhone: faker.phone.number(),
          items: request.body.items.map(item => ({
            id: item.itemId || faker.string.uuid(),
            itemId: item.itemId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            options: item.options,
            notes: item.notes,
            isFreeForm: item.isFreeForm,
            freeFormText: item.freeFormText,
            freeFormAudioUri: item.freeFormAudioUri,
          })),
          status: 'pending',
          statusHistory: [
            {
              status: 'pending',
              timestamp: now.toISOString(),
              message: 'Order placed successfully',
            },
          ],
          subtotal: request.body.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
          deliveryFee: 10,
          tax: 0,
          total: request.body.items.reduce((sum, item) => sum + item.price * item.quantity, 0) + 10,
          address: {
            id: request.body.addressId,
            label: 'Delivery Address',
            address: faker.location.streetAddress(),
            latitude: 30.0444,
            longitude: 31.2357,
          },
          specialInstructions: request.body.specialInstructions,
          paymentMethod: request.body.paymentMethod,
          estimatedDeliveryTime: estimatedDelivery.toISOString(),
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        };

        resolve({
          order: order as any,
          message: 'Order created successfully',
        });
      }, randomIntFromInterval(800, 2000));
    });
  },
};

export default fakerCustomer;

