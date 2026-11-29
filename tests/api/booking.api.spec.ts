import { test, expect } from '../../src/fixtures';
import { factory } from '../../src/data/factory';

test.describe('Booking API', () => {
  test('create a booking and read it back @smoke', async ({ bookingApi }) => {
    const booking = factory.booking();
    const created = await bookingApi.create(booking);

    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking).toMatchObject(booking);

    const res = await bookingApi.get(created.bookingid);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(booking);
  });

  test('update a booking with a valid token', async ({ authedBookingApi }) => {
    const { bookingid } = await authedBookingApi.create(factory.booking());
    const changes = factory.booking({ additionalneeds: 'Late checkout' });

    const res = await authedBookingApi.update(bookingid, changes);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(changes);
  });

  test('delete a booking, then it is gone', async ({ authedBookingApi }) => {
    const { bookingid } = await authedBookingApi.create(factory.booking());

    const del = await authedBookingApi.delete(bookingid);
    expect(del.status()).toBe(201); // Restful Booker returns 201 on delete

    const get = await authedBookingApi.get(bookingid);
    expect(get.status()).toBe(404);
  });

  test('update without a token is rejected', async ({ bookingApi, request }) => {
    const { bookingid } = await bookingApi.create(factory.booking());
    const res = await request.put(`/booking/${bookingid}`, { data: factory.booking() });
    expect(res.status()).toBe(403);
  });
});
