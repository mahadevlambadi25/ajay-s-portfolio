# Calendar booking: how to connect the real API

Today the page is a **demo**: example time slots, nothing is saved or sent.

## Files
- `index.html`: the calendar, form and preview screen.
- `booking-service.js`: the only place that will call the API.

## Settings
This is a static site, so `.env` / `.env.local` values never reach the browser by themselves.

- **API that needs no secret:** set `enabled`, `provider` and `apiBaseUrl` at the top of
  `booking-service.js` and write the three functions.
- **API that needs a key:** add a server function (for example in Vercel, `api/`). Put
  `BOOKING_ENABLED`, `BOOKING_PROVIDER`, `BOOKING_API_BASE_URL` and `BOOKING_API_KEY` in
  Vercel > Project > Settings > Environment Variables. The function calls the booking API, and
  `booking-service.js` calls the function. The key never reaches the browser.

## Contract the page expects

| Function | Input | Output |
|---|---|---|
| `getAvailableSlots(date)` | `YYYY-MM-DD`, India date | `[{time:"HH:MM", status:"available"\|"booked"\|"unavailable"}]` |
| `createBooking(details)` | date, time, name, email, phone, purpose, message | `{status:"confirmed"\|"pending", reference}` |
| `getBookingStatus(reference)` | reference | `{status, reference}` |

Times are India Standard Time. On failure, throw an `Error`; the page shows a safe message.
If the slot was taken, throw an error with `code = "taken"`.
`getBookingStatus` is ready but no screen uses it yet.

## Needed from the booking system
1. API address, authentication method and documentation.
2. Endpoints for slots, create booking and status, with error codes.
3. Server-side validation and double-booking protection.
4. CORS permission for this website (if the browser calls it directly).
5. Confirmation emails, cancel/reschedule, and protection against spam bookings.
6. Working days, hours, meeting length and how far ahead booking is allowed.
