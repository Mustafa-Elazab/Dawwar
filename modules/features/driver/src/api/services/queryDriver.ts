import { httpClient } from '@modules/core';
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

const queryDriver = {
  updateStatus: (request: ApiRequest<UpdateDriverStatusBody>): Promise<{ success: boolean }> =>
    httpClient
      .put<{ success: boolean }>('/driver/status', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  updateLocation: (
    request: ApiRequest<UpdateDriverLocationBody>,
  ): Promise<{ success: boolean }> =>
    httpClient
      .put<{ success: boolean }>('/driver/location', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  acceptDelivery: (request: ApiRequest<AcceptDeliveryBody>): Promise<AcceptDeliveryResponse> =>
    httpClient
      .post<AcceptDeliveryResponse>(`/driver/orders/${request.body.orderId}/accept`, {})
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  updateDeliveryStatus: (
    request: ApiRequest<UpdateDeliveryStatusBody>,
  ): Promise<UpdateDeliveryStatusResponse> =>
    httpClient
      .put<UpdateDeliveryStatusResponse>(
        `/driver/orders/${request.body.orderId}/status`,
        { status: request.body.status, otp: request.body.otp },
      )
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  requestPayout: (request: ApiRequest<RequestPayoutBody>): Promise<RequestPayoutResponse> =>
    httpClient
      .post<RequestPayoutResponse>('/driver/payouts/request', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  getPayouts: (): Promise<GetPayoutsResponse> =>
    httpClient
      .get<GetPayoutsResponse>('/driver/payouts')
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  getEarnings: (): Promise<GetEarningsResponse> =>
    httpClient
      .get<GetEarningsResponse>('/driver/earnings')
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),

  getAvailableOrders: (): Promise<GetAvailableOrdersResponse> =>
    httpClient
      .get<GetAvailableOrdersResponse>('/driver/orders/available')
      .then(response => response.data)
      .catch(error =>
        Promise.reject(error instanceof Error ? error : new Error(String(error))),
      ),
};

export default queryDriver;


