import { faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
}

/** Fresh, unique test data for every run, so tests never collide. */
export const factory = {
  customer(overrides: Partial<Customer> = {}): Customer {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.location.zipCode('#####'),
      ...overrides,
    };
  },

  booking(overrides: Partial<Booking> = {}): Booking {
    const checkin = faker.date.soon({ days: 30 });
    const checkout = faker.date.soon({ days: 7, refDate: checkin });
    return {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 50, max: 2000 }),
      depositpaid: faker.datatype.boolean(),
      bookingdates: { checkin: isoDate(checkin), checkout: isoDate(checkout) },
      additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Late checkout', 'Airport pickup']),
      ...overrides,
    };
  },
};

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
