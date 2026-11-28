import { test, expect } from "@playwright/test";
import { BookingClient } from "../../src/api/BookingClient";
import { validBooking } from "../../src/data/booking";
import { request } from "node:http";
import { create } from "node:domain";

test.describe("Booking API", () => {
  let client: BookingClient;
  let token: string;

  test.beforeEach(async ({ request }) => {
    client = new BookingClient(request);
    const rest = await client.createToken("admin", "password123");
    token = (await rest.json()).token;
  });
  test("API-01 valid credentials return a token @smoke", async () => {
    expect(token).toBeTruthy();
  });

  test("API-04 create booking returns matching data @smoke", async () => {
    const res = await client.createBooking(validBooking);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(validBooking);
  });
  test("API-08 delete removes the booking", async () => {
    const created = await (await client.createBooking(validBooking)).json();
    const del = await client.deleteBooking(created.bookingid, token);
    expect(del.status()).toBe(201);
    const get = await client.getBooking(created.bookingid);
    expect(get.status()).toBe(404);
  });

  test("API-09 update without token is forbidden", async () => {
    const created = await (await client.createBooking(validBooking)).json();
    const res = await client.updateBooking(
      created.bookingid,
      validBooking,
      "badtoken",
    );
    expect(res.status()).toBe(403);
  });
});
