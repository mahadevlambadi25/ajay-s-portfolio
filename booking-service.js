/* Booking service: the only file that will talk to the booking API.
   The calendar in index.html uses just the three functions at the bottom.

   This is a plain static site, so the browser cannot read .env files. Set these values here
   (they are public) when the API is ready. Never put API keys, client secrets or tokens in
   this file: anything that needs one must run on a server. See docs/BOOKING.md. */
(() => {
  const config = Object.freeze({
    enabled: false,     // BOOKING_ENABLED
    provider: "",       // BOOKING_PROVIDER
    apiBaseUrl: "",     // BOOKING_API_BASE_URL
    daysAhead: 60       // how far ahead a date can be chosen
  });

  // ---- demo data, used only while enabled is false ----
  const demoTimes = ["10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
  const demoStatus = (date, index) => {
    const n = (Number(date.slice(8)) + index) % 7;
    return n === 2 ? "booked" : n === 5 ? "unavailable" : "available";
  };

  // No endpoint is guessed: this stays an error until the real API specification is written in.
  const notConnected = () => { throw new Error("The booking API is switched on but not implemented yet."); };

  window.BookingService = Object.freeze({
    config,
    isDemo: !config.enabled,

    // date "YYYY-MM-DD" (India) -> [{ time: "HH:MM", status: "available" | "booked" | "unavailable" }]
    async getAvailableSlots(date) {
      if (config.enabled) return notConnected();
      return demoTimes.map((time, index) => ({ time, status: demoStatus(date, index) }));
    },

    // { date, time, name, email, phone, purpose, message } -> { status, reference }
    // status must be "confirmed" or "pending" only when the server really saved the booking
    async createBooking(details) {
      if (config.enabled) return notConnected();
      return { status: "demo", reference: null };
    },

    // reference -> { status, reference }
    async getBookingStatus(reference) {
      if (config.enabled) return notConnected();
      return { status: "demo", reference };
    }
  });
})();
