# Farm Worker Payment Tracker

Start the backend from the project root:

```sh
npm install
npm run dev
```

The root `.env` must contain your MongoDB Atlas `MONGO_URI`. Wait for the server to start on port 5000.

In a second terminal, start the frontend:

```sh
cd client
npm install
npm run dev
```

Open the URL printed by Vite.

- Farmer: `farmer` / `farmer123`.
- Worker: their phone number / `worker123`.
- A new phone number gets the registration form after the backend confirms no registration exists.

All records now come from MongoDB through the API. There is no sample data. Refreshing returns you to login; log in again to see your saved records.

Vite forwards `/api` requests to `http://127.0.0.1:5000`. If your backend uses another port or host, create `client/.env.local` with `VITE_API_URL=http://localhost:YOUR_PORT/api` and restart Vite. A separately hosted frontend must also set `VITE_API_URL` to its backend API address before building.

## Manual checks

1. Log in as a worker with a new phone. Register a name, trade, and positive rate.
2. Log out and log in as the farmer. Select that worker and check the trade and rate fill automatically.
3. Add quantity 10 on unused dates. Check the displayed total and save. Open Payments and check the saved record.
4. Try another record overlapping those dates. The server error should appear without clearing the form or adding a record.
5. Log in as the worker. Check pending and paid totals. Registration deletion is disabled while payments are pending.
6. Log in as the farmer, pay the record, and check the pending total decreases. The row should show Paid and its payment date.
7. Log in as the worker again. Check the payment and delete the cleared registration. Paid history remains in the farmer’s Payments tab.
8. Refresh and log back in to confirm records persist.
9. Stop the backend and log in. An error with Try again should appear instead of an empty dashboard or registration form. Restart the backend and retry.

Checks from `client`:

```sh
npm run lint
npm run build
```

Backend checks from the project root:

```sh
npm test
npm run test:api
```

The API test suite uses a separate temporary database and removes it afterward. See `../server/README.md` for API request examples.
