const BOOKING_API =
  import.meta.env.VITE_BOOKING_API_URL || "https://www.skccaterers.in/api/public/bookings";

/* Errors carry per-field messages from the server so the form can highlight them */
export class BookingError extends Error {
  constructor(message, fields = {}) {
    super(message);
    this.fields = fields;
  }
}

export const submitBooking = async (payload) => {
  let response;
  try {
    response = await fetch(BOOKING_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new BookingError("Couldn't reach our server. Please check your internet and try again.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new BookingError(data?.error || "Booking failed. Please try again.", data?.fields || {});
  }
  return data;
};
