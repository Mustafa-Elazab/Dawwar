import * as React from 'react';
import { useAppDispatch } from '@modules/store';
import { updateOrderStatus, updateOrderDriverLocation, updateOrderDriver } from '../store';
import type { OrderStatus } from '../store/order.types';

class OrderWebSocket {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private dispatch: any = null;
  private isConnecting = false;

  connect(dispatch: any, accessToken?: string) {
    if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
      return;
    }

    this.dispatch = dispatch;
    this.isConnecting = true;

    try {
      // Mock WebSocket URL - replace with actual WebSocket endpoint
      const wsUrl = `wss://api.example.com/orders/ws?token=${accessToken || ''}`;
      
      // For development, we'll use a mock connection
      // In production, replace with actual WebSocket connection
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        this.isConnecting = false;
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleMessage(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.isConnecting = false;
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.isConnecting = false;
        this.attemptReconnect();
      };
    } catch (error) {
      console.error('Error creating WebSocket connection:', error);
      this.isConnecting = false;
    }
  }

  private handleMessage(data: any) {
    if (!this.dispatch) return;

    switch (data.type) {
      case 'ORDER_STATUS_UPDATE':
        this.dispatch(
          updateOrderStatus({
            orderId: data.orderId,
            status: data.status as OrderStatus,
            timestamp: data.timestamp || new Date().toISOString(),
            message: data.message,
          }),
        );
        break;

      case 'DRIVER_ASSIGNED':
        this.dispatch(
          updateOrderDriver({
            orderId: data.orderId,
            driverId: data.driverId,
            driverName: data.driverName,
            driverPhone: data.driverPhone,
          }),
        );
        break;

      case 'DRIVER_LOCATION_UPDATE':
        this.dispatch(
          updateOrderDriverLocation({
            orderId: data.orderId,
            latitude: data.latitude,
            longitude: data.longitude,
          }),
        );
        break;

      default:
        console.log('Unknown WebSocket message type:', data.type);
    }
  }

  private attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.log('Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);

    setTimeout(() => {
      if (this.dispatch) {
        // Get access token from store or storage
        this.connect(this.dispatch);
      }
    }, this.reconnectDelay);
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.dispatch = null;
    this.reconnectAttempts = 0;
  }

  send(message: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }
}

// Singleton instance
export const orderWebSocket = new OrderWebSocket();

// React Hook for using WebSocket
export const useOrderWebSocket = (accessToken?: string) => {
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    orderWebSocket.connect(dispatch, accessToken);

    return () => {
      orderWebSocket.disconnect();
    };
  }, [dispatch, accessToken]);
};


