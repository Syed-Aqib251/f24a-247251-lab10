# Lab verification

Checked on 28 November 2026 for roll number **247251**.

## Build

`npm run build` completed successfully with Next.js 16.4.6 and React 19.3.0.

## Production HTTP checks

Checked against `npm start` on a separate local port after the final source changes.

| Address | Expected | Observed |
| --- | --- | --- |
| / | 200 | 200 |
| /orders | 200 | 200 |
| /orders/1 | 200 | 200 |
| /orders/2 | 200 | 200 |
| /orders/3 | 200 | 200 |
| /orders/4 | 200 | 200 |
| /orders/9 | 404 | 404 |
| /orders/abc | 404 | 404 |
| /orders/03 | 404 | 404 |
| /not-a-page | 404 | 404 |

The valid pages include the expected customer, garment, price, due day, shared header and roll number. All four order links are present, and the Monday count is calculated as 2. The missing-order page was also checked in the production browser to confirm its required text and return link.

## Browser interaction

- Opened the order book from the home page and followed Hina's order link to `/orders/3`.
- Confirmed the initial **Not stitched** status, then pressed **Stitched**. The status became **Stitched** and the completed button was disabled.
- Captured the browser log `StitchedButton render for order 3 Stitched`. Reading the development terminal after the click returned no new output.
- Confirmed the server prints `Order page for 3` when that page is requested.
- Opened the other three customer pages and confirmed they begin **Not stitched**. Reloading also resets the local state, as expected for this exercise.
- Checked mobile order cards and detail layout at 390 pixels, and the home layout at 320, 768 and 1280 pixels. The inspected layouts had no horizontal overflow.
- Captured every required address and both states of Hina's order for `report.docx`.

## Scope

The Stitched state uses React `useState`. It is local to the current visit and does not persist after a reload. No database or session storage is required by this project's six tasks.
