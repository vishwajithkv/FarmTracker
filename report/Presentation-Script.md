# Farm Worker Payment Tracker — Five-Minute Presentation

Each presenter gets **1 minute 40 seconds**, including demonstration clicks and pauses.

| Time | Presenter | Part |
|---|---|---|
| 0:00–1:40 | Vijeth S Nadagouda | Introduction and worker demonstration |
| 1:40–3:20 | Vishwajithh K V | Farmer demonstration and main code |
| 3:20–5:00 | Surya S | Payment demonstration, database, and conclusion |

## Vijeth S Nadagouda — 0:00 to 1:40

### 0:00–0:40 — Introduce the project

Good morning. We are Vijeth, Vishwajithh, and Surya. Our project is Farm Worker Payment Tracker.

Farmers may employ workers for planting, grafting, harvesting, and general work. Each task can have a different payment rate. Maintaining these details on paper can make it difficult to calculate amounts and identify unpaid work.

Our application records worker details, completed work, and payment status. The farmer can add work and mark payments as paid. Workers can view their own details and payment records.

### 0:40–1:20 — Demonstrate the worker page

**Action:** Select Worker. Enter the prepared worker’s phone number and `worker123`. Log in.

This is the worker login. A new phone number opens a registration form where the worker enters their name, trade, and rate.

This worker is already registered, so the application displays their details. We can also see their pending and paid amounts and individual work records.

A worker cannot delete their registration while payments are pending.

**Action:** Point to the trade, rate, totals, and Delete registration button.

### 1:20–1:40 — Explain the technologies and hand over

We used React for the screens and Tailwind for styling. Node.js and Express handle server requests, while MongoDB stores the records. Vishwajithh will now demonstrate how the farmer records work.

## Vishwajithh K V — 1:40 to 3:20

### 1:40–2:20 — Demonstrate adding work

**Action:** Log out. Log in with `farmer` and `farmer123`. Select the prepared worker in Add Work.

The farmer page has two tabs: Add Work and Payments.

When we select a worker, their trade and rate fill automatically. We enter the start date, end date, and total quantity completed during those dates.

For this example, the worker’s rate is five rupees per plant. For one hundred plants, the total is five hundred rupees.

**Action:** Enter unused dates and quantity `100`. Point to ₹500, then save.

The dates describe the work period. The amount is calculated from quantity multiplied by rate.

### 2:20–2:45 — Explain the server checks

**Action:** Open Payments and point to the saved record.

The server checks that the quantity is positive and that the end date is not before the start date. It also rejects overlapping work dates for the same worker.

The server takes the rate from the saved worker record and calculates the amount again before saving.

### 2:45–3:20 — Show the main code

**Action:** Switch to `server/src/controllers/workController.js`. Have the calculation and overlap query visible beforehand.

This is our main work controller. This query checks for overlapping dates. This line multiplies the saved rate by the quantity.

The new record starts with Pending status.

On the frontend, `useState` stores changing values such as work records. `useEffect` loads records when the logged-in user changes. Surya will now demonstrate payment and explain database storage.

## Surya S — 3:20 to 5:00

### 3:20–3:55 — Demonstrate payment

**Action:** Return to the Payments tab. Point to the ₹500 pending record, then click Pay.

This record is currently pending. When we click Pay, its status changes to Paid, the payment date appears, and the total pending amount decreases.

The server updates only records that are still pending. This prevents the same record from being paid twice.

This button records a completed payment. It does not transfer money.

### 3:55–4:30 — Explain MongoDB and JSON

**Action:** Show the worker and work model files, or keep the payment screen visible.

MongoDB stores our data in two collections: workers and works. A collection contains documents, similar to individual records.

The workers collection stores the phone number, name, trade, and rate. The works collection stores work dates, quantity, amount, and payment status. The worker’s phone number connects their work records.

The browser sends data to Express as JSON. Mongoose helps check the structure and save the documents in MongoDB.

### 4:30–5:00 — Explain the limit and conclude

Our current login uses fixed credentials checked in React. It is a demonstration login; secure server-side authentication is a future improvement.

We tested duplicate registration, invalid values, overlapping dates, repeated payments, and deletion with pending payments.

This project helps farmers and workers maintain a clear record of completed work and money owed. Our source code is available in the GitHub repository linked in the report.

Thank you.

## Prepare before presenting

- Use a registered Planting worker with a rate of ₹5.
- Choose dates that do not overlap existing work.
- Keep the browser and `workController.js` ready in separate windows.
- Check that the backend and database connection work.
- Practise once with a timer; each presenter gets 1 minute 40 seconds.

Project: https://github.com/vishwajithkv/FarmTracker
