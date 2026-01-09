import { httpClient } from '@modules/core';
import type { ApiRequest } from '@modules/core';
import type { Business, Category, Order, CreateOrderBody, CreateOrderResponse } from '../types';

const queryCustomer = {
  getBusinesses: (request: ApiRequest): Promise<Business[]> =>
    httpClient
      .get<Business[]>('/customer/businesses', { params: request.params })
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),

  getBusinessById: (request: ApiRequest<any, string>): Promise<Business> =>
    httpClient
      .get<Business>(`/customer/businesses/${request.pathVar}`)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),

  getCategories: (): Promise<Category[]> =>
    httpClient
      .get<Category[]>('/customer/categories')
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),

  getOrders: (request?: ApiRequest): Promise<Order[]> =>
    httpClient
      .get<Order[]>('/customer/orders', { params: request?.params })
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),

  createOrder: (request: ApiRequest<CreateOrderBody>): Promise<CreateOrderResponse> =>
    httpClient
      .post<CreateOrderResponse>('/customer/orders', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
};

export default queryCustomer;

