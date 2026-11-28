import { randomUUID } from 'node:crypto';
import { expect, test as base } from '@playwright/test';
import { BookerApiClient, type Booking } from './booker-api.client';

const test = base.extend<{
  api: BookerApiClient;
  createdBooking: { id: number; booking: Booking; token: string };
}>({
  api: async ({ request }, use) => {
    await use(new BookerApiClient(request));
  },

  createdBooking: async ({ api }, use) => {
    const authResponse = await api.createToken('admin', 'password123');
    expect(authResponse.status(), 'Create an auth token').toBe(200);
    const authBody: { token: string } = await authResponse.json();
    expect(authBody).toEqual({ token: expect.stringMatching(/\S/) });
    const { token } = authBody;

    const booking: Booking = {
      firstname: 'Playwright',
      lastname: `Guest-${randomUUID()}`,
      totalprice: 150,
      depositpaid: true,
      bookingdates: { checkin: '2030-06-10', checkout: '2030-06-13' },
      additionalneeds: 'Breakfast',
    };

    const createResponse = await api.createBooking(booking);
    expect(createResponse.status(), 'Create a booking').toBe(200);
    const created: { bookingid: number; booking: Booking } = await createResponse.json();
    const id = created.bookingid;
    expect(id).toBeGreaterThan(0);

    try {
      expect(created.booking).toEqual(booking);
      await use({ id, booking, token });
    } finally {
      const remaining = await api.getBooking(id);
      if (remaining.status() !== 404) {
        expect(remaining.status(), 'Find the booking during cleanup').toBe(200);
        const current: Booking = await remaining.json();
        // The public service periodically resets and can reuse booking IDs.
        if (current.lastname === booking.lastname) {
          const cleanup = await api.deleteBooking(id, token);
          expect(cleanup.status(), 'Clean up the test booking').toBe(201);
        }
      }
    }
  },
});

test('creates, updates, and deletes a booking using an auth token', async ({ api, createdBooking }) => {
  const { id, booking, token } = createdBooking;
  const updatedBooking: Booking = { ...booking, totalprice: 220, additionalneeds: 'Late checkout' };

  const updateResponse = await api.updateBooking(id, updatedBooking, token);
  expect(updateResponse.status(), 'Update the booking').toBe(200);
  expect(await updateResponse.json()).toEqual(updatedBooking);

  const getResponse = await api.getBooking(id);
  expect(getResponse.status(), 'Read the updated booking').toBe(200);
  expect(await getResponse.json()).toEqual(updatedBooking);

  const deleteResponse = await api.deleteBooking(id, token);
  expect(deleteResponse.status(), 'Delete the booking').toBe(201);

  const missingResponse = await api.getBooking(id);
  expect(missingResponse.status(), 'Look up the deleted booking').toBe(404);
});

test('rejects invalid credentials without issuing a token', async ({ api }) => {
  const response = await api.createToken('admin', 'incorrect-password');
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ reason: 'Bad credentials' });
});

test('rejects deleting an existing booking without a token', async ({ api, createdBooking }) => {
  const { id, booking } = createdBooking;
  const response = await api.deleteBooking(id);
  expect(response.status()).toBe(403);

  const remaining = await api.getBooking(id);
  expect(remaining.status()).toBe(200);
  expect(await remaining.json()).toEqual(booking);
});

test('returns 404 for a missing booking ID', async ({ api }) => {
  const response = await api.getBooking(-1);
  expect(response.status()).toBe(404);
});
