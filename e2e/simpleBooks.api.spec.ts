import { APIRequestContext, expect, request, test } from '@playwright/test';
import { SimpleBooksApi } from '../api/SimpleBooksApi';

test.describe.serial('Simple Books API', () => {
  let apiContext: APIRequestContext;
  let simpleBooksApi: SimpleBooksApi;
  let token: string;
  let orderId: string;
  let bookId: number;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: 'https://simple-books-api.click',
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
      },
    });
    simpleBooksApi = new SimpleBooksApi(apiContext);

    const booksResponse = await simpleBooksApi.getBooks({ limit: 1, type: 'fiction' });
    expect(booksResponse.ok()).toBeTruthy();

    const books = await booksResponse.json();
    bookId = books[0].id;

    const timestamp = Date.now();
    const registerResponse = await simpleBooksApi.registerClient(
      `Playwright Client ${timestamp}`,
      `playwright.${timestamp}@example.com`,
    );

    expect(registerResponse.status()).toBe(201);
    const registerBody = await registerResponse.json();
    token = registerBody.accessToken;
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('GET /status returns API status', async () => {
    const response = await simpleBooksApi.getStatus();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ status: 'OK' });
  });

  test('GET /books returns a filtered list of books', async () => {
    const response = await simpleBooksApi.getBooks({ type: 'fiction', limit: 3 });

    expect(response.status()).toBe(200);
    const books = await response.json();

    expect(Array.isArray(books)).toBeTruthy();
    expect(books.length).toBeLessThanOrEqual(3);
    expect(books.length).toBeGreaterThan(0);
  });

  test('GET /books/:bookId returns a single book', async () => {
    const response = await simpleBooksApi.getBook(bookId);

    expect(response.status()).toBe(200);
    const book = await response.json();

    expect(book.id).toBe(bookId);
    expect(book.name).toBeTruthy();
    expect(book.type).toBeTruthy();
    expect(book.available).not.toBeUndefined();
  });

  test('POST /orders creates a new order with token auth', async () => {
    const response = await simpleBooksApi.createOrder(token, bookId, 'Ramya QA');

    expect(response.status()).toBe(201);
    const body = await response.json();

    expect(body.created).toBeTruthy();
    expect(body.orderId).toBeTruthy();
    orderId = body.orderId;
  });

  test('GET /orders returns created orders for the authenticated client', async () => {
    const response = await simpleBooksApi.getOrders(token);

    expect(response.status()).toBe(200);
    const orders = await response.json();

    expect(Array.isArray(orders)).toBeTruthy();
    expect(orders.some((order: { id: string }) => order.id === orderId)).toBeTruthy();
  });

  test('GET /orders/:orderId returns the created order', async () => {
    const response = await simpleBooksApi.getOrder(token, orderId);

    expect(response.status()).toBe(200);
    const order = await response.json();

    expect(order.id).toBe(orderId);
    expect(order.bookId).toBe(bookId);
    expect(order.customerName).toBe('Ramya QA');
  });

  test('PATCH /orders/:orderId updates the customer name', async () => {
    const response = await simpleBooksApi.updateOrder(token, orderId, 'Ramya Updated');

    expect(response.status()).toBe(204);

    const getOrderResponse = await simpleBooksApi.getOrder(token, orderId);

    expect(getOrderResponse.status()).toBe(200);
    const updatedOrder = await getOrderResponse.json();
    expect(updatedOrder.customerName).toBe('Ramya Updated');
  });

  test('DELETE /orders/:orderId removes the order', async () => {
    const response = await simpleBooksApi.deleteOrder(token, orderId);

    expect(response.status()).toBe(204);

    const getDeletedOrderResponse = await simpleBooksApi.getOrder(token, orderId);

    expect(getDeletedOrderResponse.status()).toBe(404);
    const deletedOrderBody = await getDeletedOrderResponse.json();
    expect(deletedOrderBody).toEqual({ error: `No order with id ${orderId}.` });
  });
});
