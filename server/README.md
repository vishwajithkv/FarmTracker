# Farm Worker Payment Tracker API

Run these commands from the project root:

```sh
npm install
npm run dev
```

The root `.env` must contain your `MONGO_URI`. `PORT` is optional and defaults to 5000. The server connects to MongoDB and prepares model indexes before listening. `npm start` also works.

Use your MongoDB Atlas cluster: adding work and deleting registrations use transactions to protect against simultaneous requests. A standalone local MongoDB instance does not support these transactions.

## Endpoints

| Method | URL | Purpose |
| --- | --- | --- |
| POST | `/api/workers` | Register a worker |
| GET | `/api/workers` | List workers |
| GET | `/api/workers/:phone` | Get worker details |
| DELETE | `/api/workers/:phone` | Delete a registration with no pending payments |
| POST | `/api/works` | Add work |
| GET | `/api/works` | List all work |
| GET | `/api/works?phone=9876543210` | List one worker’s work |
| PATCH | `/api/works/:id/pay` | Mark a pending record as paid |

Send JSON with `Content-Type: application/json`. Use strings for phone numbers, numbers for rate and quantity, and `YYYY-MM-DD` for work dates. Successful creation returns the saved document with status 201. Lists return arrays. Errors return `{ "message": "..." }`.

Registration body:

```json
{
  "phone": "9876543210",
  "name": "Ravi Kumar",
  "trade": "Planting",
  "rate": 5
}
```

Work body:

```json
{
  "workerPhone": "9876543210",
  "startDate": "2026-12-10",
  "endDate": "2026-12-11",
  "quantity": 10
}
```

The saved amount should be 50. The server takes name, trade, and rate from the worker record and always creates work as Pending. Work date ranges include both boundary dates. Paid history remains when a registration is deleted.

## Test

```sh
npm test
npm run test:api
```

`npm test` runs eight validation tests without a database. `npm run test:api` uses `MONGO_URI` but chooses a separate database named `farm_tracker_api_test_<timestamp>` and drops only that database afterward. Your Atlas database user must be allowed to create and remove this temporary database. The test starts its own server, so you do not need to start the app first.

The API suite checks duplicate registration, server-calculated amounts, overlaps, pending-payment deletion, phone filtering, simultaneous payments/work requests, and retained payment history.

For a manual check, use Postman or another API client:

1. Register a worker, then register the same phone again: expect 409.
2. Add work and check its rate and calculated amount. Repeat with overlapping dates: expect 409.
3. Try quantity 0, negative rate, invalid dates, and an end date before the start: expect 400.
4. Delete the worker while work is Pending: expect 409.
5. Pay using the work document’s `_id`. Pay again: expect 409.
6. Delete the cleared registration: expect 200. Its paid work should still appear in GET `/api/works`.

If Atlas cannot be reached, check that the cluster is running, your credentials are correct, and Atlas Network Access permits the machine running the server.

The frontend now calls these endpoints with fetch. Start it in a second terminal with `cd client` and `npm run dev`. Vite forwards `/api` requests to port 5000. See `../client/README.md` for the full app test steps.
