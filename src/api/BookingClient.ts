import { APIRequestContext } from "@playwright/test";

export class BookingClient {
  constructor(private request: APIRequestContext) {}

  async createToken(username: string, password: string) {
    return this.request.post("/auth", { data: { username, password } });
  }
  async createBooking(body: object) {
    return this.request.post("/booking", { data: body });
  }
  async getBooking(id: number) {
    return this.request.get(`/booking/${id}`, {
      headers: { Accept: "application/json" },
    });
  }
  async updateBooking(id: number, body: object, token: string) {
    return this.request.put(`/booking/${id}`, {
      data: body,
      headers: { Cookie: `token=${token}`, Accept: "application/json" },
    });
  }
  async deleteBooking(id: number, token: string) {
    return this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
  async getBookingIds() {
    return this.request.get("/booking");
  }

  async partialUpdateBooking(id: number, body: object, token: string) {
    return this.request.patch(`/booking/${id}`, {
      data: body,
      headers: { Cookie: `token=${token}`, Accept: "application/json" },
    });
  }
}
