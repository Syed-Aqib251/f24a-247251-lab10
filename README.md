# Bazaar Tailor

Lab 10 — Next.js: pages, addresses, and a route handler

**Student:** Syed Aqib · **Roll number:** 247251 · **Section:** BSCS-F24-A

**Project 1:** The tailor · **Assigned colour:** green

A responsive order book with a shared green header, four customer orders, dynamic detail pages, an accessible stitching control, and a custom 404 page. The last digit of 247251 is 1, so order 3 is **Hina / kurta / Rs 1,800 / Monday**.

![Bazaar Tailor home page](docs/preview.jpg)

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build` followed by `npm start`.

The project was created with the lab's create-next-app command, using `f24a-247251-lab10` as the folder name. Git initialization was handled separately so the history contains the six required task commits.

## Pages

| Address   | Result                                       |
| --------- | -------------------------------------------- |
| /         | Atelier home and order book link             |
| /orders   | Four linked orders; calculated Due Monday: 2 |
| /orders/1 | Asad, shalwar kameez, Rs 2,500, Monday       |
| /orders/2 | Bilal, waistcoat, Rs 4,000, Tuesday          |
| /orders/3 | Hina, kurta, Rs 1,800, Monday                |
| /orders/4 | Faraz, sherwani, Rs 15,000, Friday           |
| /orders/9 | This page could not be found. HTTP 404       |

## How it works

- `app/layout.js` supplies the white-on-green Bazaar Tailor header and roll number footer on every page.
- `app/orders.js` is the shared source of all four orders. The list uses `map`; Monday's count uses `filter`; the total uses `reduce`.
- `app/orders/page.js` uses Next.js `Link` for each order. Prefetch is disabled on these links to make the lab's terminal logging easier to observe.
- `app/orders/[id]/page.js` remains a Server Component. It awaits `params`, selects an order, and calls `notFound()` for an unknown id.
- `app/StitchedButton.js` starts with `"use client"`. Its `useState` changes Not stitched to Stitched. The page is keyed by order id so one customer's local state is not reused for another customer.

The stitching state intentionally lives in browser memory for this lab. It resets on a reload or a fresh visit; no database or durable order update is implemented.

## Observe the two consoles

1. Start `npm run dev` and open /orders/3. The server terminal prints `Order page for 3`.
2. Open Chrome DevTools Console. The button logs `StitchedButton render for order 3 Not stitched`.
3. Click **Stitched**. The status becomes **Stitched** and the browser logs `StitchedButton render for order 3 Stitched`. The click makes no server request and causes no new order-page terminal log.
4. React Strict Mode can repeat development render logs. Client Components may also render on the server during the initial request; the browser interaction itself runs locally.

## Required commit sequence

1. 1 The tailor — The project
2. 1 The tailor — The layout
3. 1 The tailor — The orders
4. 1 The tailor — One order
5. 1 The tailor — The Stitched button
6. 1 The tailor — Two places that print

## Submission

The submission ZIP contains this project folder and `report.docx`. It excludes `node_modules`, `.next`, and `.git`. The report includes the project explanation, verification results, and screenshots of every listed address.

## Framework references

- [Next.js pages and async params](https://nextjs.org/docs/app/api-reference/file-conventions/page)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [The not-found convention](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
