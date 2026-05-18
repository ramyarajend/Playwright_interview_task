import { APIRequestContext, APIResponse } from '@playwright/test';

export class SimpleBooksApi {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getStatus(): Promise<APIResponse> {
    return this.request.get('/status');
  }

  async getBooks(params?: { type?: 'fiction' | 'non-fiction'; limit?: number }): Promise<APIResponse> {
    return this.request.get('/books', { params });
  }

  async getBook(bookId: number): Promise<APIResponse> {
    return this.request.get(`/books/${bookId}`);
  }

  async registerClient(clientName: string, clientEmail: string): Promise<APIResponse> {
    return this.request.post('/api-clients', {
      data: {
        clientName,
        clientEmail,
      },
    });
  }

  async createOrder(token: string, bookId: number, customerName: string): Promise<APIResponse> {
    return this.request.post('/orders', {
      headers: this.authHeader(token),
      data: {
        bookId,
        customerName,
      },
    });
  }

  async getOrders(token: string): Promise<APIResponse> {
    return this.request.get('/orders', {
      headers: this.authHeader(token),
    });
  }

  async getOrder(token: string, orderId: string): Promise<APIResponse> {
    return this.request.get(`/orders/${orderId}`, {
      headers: this.authHeader(token),
    });
  }

  async updateOrder(token: string, orderId: string, customerName: string): Promise<APIResponse> {
    return this.request.patch(`/orders/${orderId}`, {
      headers: this.authHeader(token),
      data: {
        customerName,
      },
    });
  }

  async deleteOrder(token: string, orderId: string): Promise<APIResponse> {
    return this.request.delete(`/orders/${orderId}`, {
      headers: this.authHeader(token),
    });
  }

  private authHeader(token: string) {
    return {
      Authorization: `Bearer ${token}`,
    };
  }
}
