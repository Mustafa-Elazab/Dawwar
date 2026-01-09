import { faker } from '@faker-js/faker';
import { randomIntFromInterval } from '@modules/utils';
import type { ApiRequest } from '@modules/core';
import type {
  UpdateDriverStatusBody,
  UpdateDriverLocationBody,
  AcceptDeliveryBody,
  AcceptDeliveryResponse,
  UpdateDeliveryStatusBody,
  UpdateDeliveryStatusResponse,
  RequestPayoutBody,
  RequestPayoutResponse,
  GetPayoutsResponse,
  GetEarningsResponse,
  GetAvailableOrdersResponse,
} from '../types';

const getLogMessage = (message: string) => `## fakers::fakerDriver:: ${message}`;

export const fakerDriver = {
  updateStatus: (request: ApiRequest<UpdateDriverStatusBody>): Promise<{ success: boolean }> => {
    console.info(getLogMessage('updateStatus'), request);

    return new Promise(resolve => {
      setTimeout(
        () => {
          resolve({ success: true });
        },
        randomIntFromInterval(300, 600),
      );
    });
  },

  updateLocation: (
    request: ApiRequest<UpdateDriverLocationBody>,
  ): Promise<{ success: boolean }> => {
    console.info(getLogMessage('updateLocation'), request);

    return new Promise(resolve => {
      setTimeout(
        () => {
          resolve({ success: true });
        },
        randomIntFromInterval(200, 400),
      );
    });
  },

  acceptDelivery: (
    request: ApiRequest<AcceptDeliveryBody>,
  ): Promise<AcceptDeliveryResponse> => {
    console.info(getLogMessage('acceptDelivery'), request);

    return new Promise(resolve => {
      setTimeout(
        () => {
          resolve({
            success: true,
            message: 'Delivery accepted successfully',
            delivery: {
              orderId: request.body.orderId,
              pickupOtp: faker.number.int({ min: 1000, max: 9999 }).toString(),
              deliveryOtp: faker.number.int({ min: 1000, max: 9999 }).toString(),
            },
          });
        },
        randomIntFromInterval(500, 1000),
      );
    });
  },

  updateDeliveryStatus: (
    request: ApiRequest<UpdateDeliveryStatusBody>,
  ): Promise<UpdateDeliveryStatusResponse> => {
    console.info(getLogMessage('updateDeliveryStatus'), request);

    return new Promise(resolve => {
      setTimeout(
        () => {
          resolve({
            success: true,
            message: 'Delivery status updated successfully',
          });
        },
        randomIntFromInterval(500, 1000),
      );
    });
  },

  requestPayout: (
    request: ApiRequest<RequestPayoutBody>,
  ): Promise<RequestPayoutResponse> => {
    console.info(getLogMessage('requestPayout'), request);

    return new Promise(resolve => {
      setTimeout(
        () => {
          resolve({
            success: true,
            message: 'Payout request submitted successfully',
            payoutId: faker.string.alphanumeric(8).toUpperCase(),
          });
        },
        randomIntFromInterval(800, 1500),
      );
    });
  },

  getPayouts: (): Promise<GetPayoutsResponse> => {
    console.info(getLogMessage('getPayouts'));

    return new Promise(resolve => {
      setTimeout(() => {
        const count = randomIntFromInterval(5, 15);
        const payouts = Array.from({ length: count }).map((_, index) => ({
          id: faker.string.uuid(),
          amount: Number(faker.commerce.price({ min: 100, max: 2000 })),
          status: ['pending', 'processing', 'completed', 'failed'][
            randomIntFromInterval(0, 3)
          ] as any,
          requestedAt: faker.date.recent({ days: 60 }).toISOString(),
          completedAt:
            Math.random() > 0.5 ? faker.date.recent({ days: 30 }).toISOString() : undefined,
          paymentMethod: ['bank_transfer', 'wallet'][randomIntFromInterval(0, 1)],
          transactionId:
            Math.random() > 0.5 ? faker.string.alphanumeric(12).toUpperCase() : undefined,
        }));

        resolve({
          payouts: payouts.sort(
            (a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime(),
          ),
          total: payouts.reduce((sum, p) => sum + p.amount, 0),
        });
      }, randomIntFromInterval(500, 1000));
    });
  },

  getEarnings: (): Promise<GetEarningsResponse> => {
    console.info(getLogMessage('getEarnings'));

    return new Promise(resolve => {
      setTimeout(() => {
        const today = Number(faker.commerce.price({ min: 50, max: 500 }));
        const week = today * randomIntFromInterval(3, 7);
        const month = week * randomIntFromInterval(3, 5);
        const total = Number(faker.commerce.price({ min: 1000, max: 10000 }));
        const availableBalance = Number(faker.commerce.price({ min: 0, max: 500 }));

        const breakdown = Array.from({ length: 20 }).map((_, index) => ({
          id: faker.string.uuid(),
          orderId: `ORD${String(index + 1).padStart(6, '0')}`,
          date: faker.date.recent({ days: 30 }).toLocaleDateString(),
          amount: Number(faker.commerce.price({ min: 20, max: 100 })),
        }));

        resolve({
          earnings: {
            today,
            week,
            month,
            total,
            availableBalance,
          },
          breakdown,
        });
      }, randomIntFromInterval(500, 1000));
    });
  },

  getAvailableOrders: (): Promise<GetAvailableOrdersResponse> => {
    console.info(getLogMessage('getAvailableOrders'));

    return new Promise(resolve => {
      setTimeout(() => {
        const count = randomIntFromInterval(0, 5);
        const orders = Array.from({ length: count }).map(() => {
          const expiresAt = new Date(Date.now() + randomIntFromInterval(30, 120) * 1000);

          return {
            id: faker.string.uuid(),
            orderId: faker.string.alphanumeric(8).toUpperCase(),
            businessId: faker.string.uuid(),
            businessName: faker.company.name(),
            businessAddress: faker.location.streetAddress(),
            businessLocation: {
              latitude: 30.0444 + (Math.random() - 0.5) * 0.1,
              longitude: 31.2357 + (Math.random() - 0.5) * 0.1,
            },
            customerName: faker.person.fullName(),
            customerPhone: faker.phone.number(),
            customerAddress: faker.location.streetAddress(),
            customerLocation: {
              latitude: 30.0444 + (Math.random() - 0.5) * 0.1,
              longitude: 31.2357 + (Math.random() - 0.5) * 0.1,
            },
            deliveryFee: Number(faker.commerce.price({ min: 20, max: 100 })),
            distance: Number((Math.random() * 10).toFixed(1)),
            estimatedDeliveryTime: randomIntFromInterval(15, 45),
            expiresAt: expiresAt.toISOString(),
            itemsCount: randomIntFromInterval(1, 5),
            specialInstructions:
              Math.random() > 0.7 ? faker.lorem.sentence() : undefined,
          };
        });

        resolve({ orders });
      }, randomIntFromInterval(500, 1000));
    });
  },
};

export default fakerDriver;


