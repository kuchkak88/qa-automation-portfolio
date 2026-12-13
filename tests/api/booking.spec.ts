import { test, expect } from "@playwright/test";
import { BookingClient } from "../../src/api/BookingClient";
import { validBooking } from "../../src/data/booking";
import { requireEnv } from "../../src/data/env";
import {
  authResponseSchema,
  bookingIdListSchema,
  bookingSchema,
  createBookingResponseSchema,
} from "../../src/data/schemas";

test.describe("Booking API", () => {
  let client: BookingClient;
  let token: string;
  let invalidToken: string;

  test.beforeEach(async ({ request }) => {
    client = new BookingClient(request);
    const rest = await client.createToken(
      requireEnv("BOOKER_USER"),
      requireEnv("BOOKER_PASSWORD"),
    );
    token = (await rest.json()).token;
  });

  test("API-01 valid credentials return a token @smoke", async () => {
    const res = await client.createToken(
      requireEnv("BOOKER_USER"),
      requireEnv("BOOKER_PASSWORD"),
    );
    authResponseSchema.parse(await res.json());
    expect(token).toBeTruthy();
  });

  test("API-02 invalid credentials are rejected", async () => {
    const res = await client.createToken(
      requireEnv("BOOKER_USER"),
      "wrongpassword",
    );
    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe("Bad credentials");
  });

  test("API-03 returns list of booking IDs @smoke", async () => {
    const res = await client.getBookingIds();
    expect(res.status()).toBe(200);
    const body = await res.json();
    bookingIdListSchema.parse(body);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(typeof body[0].bookingid).toBe("number");
  });

  test("API-04 create booking returns matching data @smoke", async () => {
    const res = await client.createBooking(validBooking);
    expect(res.status()).toBe(200);
    const body = await res.json();
    createBookingResponseSchema.parse(body);
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(validBooking);
  });

  test("API-05 returns the created booking", async () => {
    const created = await (await client.createBooking(validBooking)).json();
    const res = await client.getBooking(created.bookingid);
    expect(res.status()).toBe(200);
    const fetched = await res.json();
    bookingSchema.parse(fetched);
    expect(fetched).toMatchObject(validBooking);
  });

  test("API-06 update with token changes data", async () => {
    const created = await (await client.createBooking(validBooking)).json();
    const updated = { ...validBooking, firstname: "Bruce", totalprice: 250 };
    const res = await client.updateBooking(created.bookingid, updated, token);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(updated);
  });

  test("API-07 partial update changes only given fields", async () => {
    const created = await (await client.createBooking(validBooking)).json();
    const res = await client.partialUpdateBooking(
      created.bookingid,
      { firstname: "Bruce" },
      token,
    );
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.firstname).toBe("Bruce");
    expect(body.lastname).toBe(validBooking.lastname);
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

  test("API-10 non-existent ID returns 404", async () => {
    const res = await client.getBooking(99999999);
    expect(res.status()).toBe(404);
  });
});
