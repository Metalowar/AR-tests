import type { APIRequestContext } from '@playwright/test';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

export class BookerApiClient {
  constructor(private readonly request: APIRequestContext) {}

  createToken(username: string, password: string) {
    return this.request.post('/auth', { data: { username, password } });
  }

  createBooking(booking: Booking) {
    return this.request.post('/booking', { data: booking });
  }

  getBooking(id: number) {
    return this.request.get(`/booking/${id}`);
  }

  updateBooking(id: number, booking: Booking, token: string) {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  deleteBooking(id: number, token?: string) {
    return this.request.delete(`/booking/${id}`, {
      headers: token === undefined ? undefined : { Cookie: `token=${token}` },
    });
  }
}
