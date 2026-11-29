import { expect, type APIRequestContext } from '@playwright/test';
import type { Booking } from '../data/factory';

export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

/** Thin client for the Restful Booker API. */
export class BookingApi {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  async authenticate(username: string, password: string): Promise<string> {
    const res = await this.request.post('/auth', { data: { username, password } });
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.token, 'auth should return a token').toBeTruthy();
    this.token = body.token as string;
    return this.token;
  }

  async create(booking: Booking): Promise<CreatedBooking> {
    const res = await this.request.post('/booking', {
      data: booking,
      headers: { Accept: 'application/json' },
    });
    expect(res.status()).toBe(200);
    return (await res.json()) as CreatedBooking;
  }

  async get(id: number) {
    return this.request.get(`/booking/${id}`, { headers: { Accept: 'application/json' } });
  }

  async update(id: number, booking: Booking) {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Accept: 'application/json', ...this.authHeader() },
    });
  }

  async delete(id: number) {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeader() });
  }

  private authHeader(): Record<string, string> {
    if (!this.token) throw new Error('Call authenticate() before write operations.');
    return { Cookie: `token=${this.token}` };
  }
}
