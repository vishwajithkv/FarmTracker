#set document(title: "Farm Worker Payment Tracker", author: ("Vijeth S Nadagouda", "Vishwajithh K V", "Surya S"))
#set page(paper: "a4", margin: (x: 24mm, y: 25mm), background: place(top + left, dx: 12mm, dy: 12mm, rect(width: 186mm, height: 273mm, stroke: 1pt)))
#set page(footer: context align(left, text(size: 9pt)[#counter(page).display() | Page]))
#set text(font: "Liberation Serif", size: 12pt)
#set par(justify: true, leading: 0.85em, spacing: 12pt)
#let accent = black
#show heading.where(level: 1): it => block(width: 100%, above: 22pt, below: 16pt)[#text(font: "Liberation Serif", size: 17pt, weight: "bold", fill: black)[#upper(it.body)]]
#show heading.where(level: 2): it => block(above: 15pt, below: 8pt)[#text(font: "Liberation Serif", size: 13pt, weight: "bold", fill: black)[#it.body]]
#show heading.where(level: 3): it => block(above: 10pt, below: 6pt)[#text(font: "Liberation Serif", size: 12pt, weight: "bold", fill: black)[#it.body]]
#set table(stroke: 0.4pt + rgb("aab8bf"), fill: none)
#show table: set par(justify: false, leading: 0.45em, spacing: 0.4em)
#show figure.caption: set text(font: "Liberation Sans", size: 10pt, fill: rgb("425563"))
#show raw.where(block: true): it => block(width: 100%, inset: 10pt, breakable: true)[#set par(justify: false, leading: 0.4em, spacing: 0pt); #it]
#show raw: set text(font: "DejaVu Sans Mono", size: 8pt)
#let chapter(title) = { heading(level: 1, title) }
#let shot(path, caption) = figure(image(path, width: 85%), caption: caption)
#set page(footer: none)
#align(center)[
#set text(font: "Liberation Serif", size: 15pt, fill: black)
#set par(justify: false, leading: 0.4em, spacing: 0.5em)
#set table(fill: none)
#v(2mm)
#image("assets/fresh-cover-000.png", width: 100%)
#v(5mm)
#text(size: 23pt, weight: "bold")[OPEN ENDED EXPERIMENT]
#v(3mm)
#text(size: 17pt)[FULL STACK DEVELOPMENT LABORATORY]

BISFS508
#v(17mm)
#text(size: 27pt, weight: "bold")[Farm Worker Payment Tracker]
#v(20mm)
Submitted By,
#v(4mm)
#table(columns: (88mm, 40mm), stroke: none, align: left, inset: (x: 2pt, y: 3pt),
[VIJETH S NADAGOUDA], [4VV24IS179],
[VISHWAJITHH K V], [4VV24IS180],
[SURYA S], [4VV24IS159])
#v(23mm)
#text(weight: "bold")[Dr. R Kasturi Rangan]

Assistant Professor\
ISE, VVCE
#v(10mm)
#text(weight: "bold")[V SEMESTER]
#v(3mm)
#text(size: 15pt, weight: "bold")[INFORMATION SCIENCE & ENGINEERING\ (2026–27)]
]
#pagebreak()
#set page(footer: context align(left, text(size: 9pt)[#counter(page).display() | Page]))
#heading(level: 1, outlined: false)[TABLE OF CONTENTS]
#context {
  let entries = query(heading).filter(item => item.outlined and item.level <= 2)
  for entry in entries {
    let top = entry.level == 1
    block(width: 100%, above: if top { 10pt } else { 0pt }, below: 0pt, inset: (left: if top { 8pt } else { 18pt }, right: 8pt, y: if top { 6pt } else { 3pt }))[
      #set text(font: "Liberation Serif", size: if top { 12pt } else { 10.5pt }, weight: if top { "bold" } else { "regular" }, fill: accent)
      #set par(justify: false, leading: 0.3em)
      #link(entry.location())[#if top { upper(entry.body) } else { entry.body } #box(width: 1fr, repeat[. #h(3pt)]) #counter(page).at(entry.location()).first()]
    ]
  }
}
#pagebreak()
#set page(
  background: place(top + left, dx: 12mm, dy: 12mm, rect(width: 186mm, height: 273mm, stroke: 1pt)),
  header: none,
  footer-descent: 5mm,
  footer: context block(width: 100%)[
    #set text(font: "Liberation Serif", size: 9pt)
    #set par(justify: false)
    #grid(columns: (1fr, auto), gutter: 8pt,
      [Department of Information Science and Engineering],
      [Page #counter(page).display()])
  ],
)
#block[
#set text(size: 11pt)
#set par(leading: 0.45em, spacing: 8pt)
#chapter("1. Introduction")
== 1.1 Introduction to the Project
Farm Worker Payment Tracker helps farmers record the work done by farm workers and track their payments. Each worker registers with a phone number, name, trade, and rate. The farmer selects a worker, enters the work dates and quantity, and checks the total amount before saving.

The application shows pending and paid records. The farmer can mark a payment as paid, and workers can view their own work and payment details. This helps both the farmer and workers keep a clear record of completed work and money owed.
== 1.2 Applications of Farm Payment Tracking
The application can help farms that pay workers by the number of plants, grafts, kilograms harvested, or hours worked. It provides a clear record of work dates, quantity, rate, and payment status. This reduces repeated calculations and makes pending payments easier to find.
== 1.3 MongoDB, Express, React, and Node.js
MongoDB stores worker and work records. Express handles server requests. React builds the screens. Node.js runs the server. JavaScript is used for both the browser and server code.
#table(columns: (1fr, 1fr), inset: 7pt, [*Trade*], [*Quantity unit*], [Planting], [Plants], [Grafting], [Grafts], [Harvesting], [Kilograms], [General work], [Hours])
#chapter("2. Problem Statement")
== 2.1 Problem Definition
Paper records can make it difficult to find a worker’s unpaid amount or check whether work has already been recorded. Manual calculations may use the wrong rate. The project provides one place to register workers, record work, and mark payments as paid.
== 2.2 Objectives
- Register each phone number only once.
- Store each worker’s name, trade, and rate.
- Calculate the amount from quantity and the saved worker rate.
- Prevent overlapping work dates for the same worker.
- Show pending and paid payment records.
- Prevent repeated payment of a paid record.
- Allow registration deletion only when no payments are pending.
== 2.3 Scope and Assumptions
The project supports one farmer login and worker login through a phone number and a fixed password. Login is a simple classroom demonstration performed in the browser. The server does not enforce user roles through a secure login system.

The Pay button records payment status. It does not transfer money. The application needs a browser, the running server, and access to MongoDB Atlas. A database that supports transactions is required for work creation and registration deletion.
]
#pagebreak()
#chapter("3. System Design")
== 3.1 Technologies Used
#table(columns: (47mm, 1fr), inset: 6pt, [*Technology*], [*Purpose*], [React and Vite], [Build and run the browser screens.], [Tailwind], [Style forms, tables, buttons, and page layouts.], [Node.js and Express], [Run the server and handle requests.], [MongoDB Atlas], [Store worker and work records.], [Mongoose], [Define document fields and check saved values.], [Fetch], [Send browser requests to the server.])
== 3.2 System Architecture
#align(center)[
#block(width: 90%, stroke: 0.7pt, inset: 12pt)[*Browser: React screens*\ Login → Farmer page or Worker page]
↓ Requests and responses
#block(width: 90%, stroke: 0.7pt, inset: 12pt)[*Server: Express and Node.js*\ Routes → Controllers → Rules and calculations]
↓ Read and save records
#block(width: 90%, stroke: 0.7pt, inset: 12pt)[*Database: MongoDB Atlas*\ Workers and works]
]
The server connects to the database before it starts accepting requests. The browser shows loading messages while records are being fetched and shows an error when a request fails.

== 3.3 Database Design
*Workers collection*
#table(columns: (40mm, 1fr), inset: 6pt, [*Field*], [*Purpose*], [phone], [Unique phone number stored as text.], [name], [Worker’s name.], [trade], [One of the four supported trades.], [rate], [Positive rate for each quantity unit.])
*Works collection*
#table(columns: (40mm, 1fr), inset: 5pt, [*Field*], [*Purpose*], [workerPhone], [Links work to a worker’s phone.], [workerName], [Worker’s name at the time work is saved.], [trade and rate], [Values copied from the saved worker record.], [startDate and endDate], [First and last work dates.], [quantity], [Positive amount of work completed.], [amount], [Quantity multiplied by the saved rate.], [status], [Pending or Paid.], [paidOn], [Date and time the payment is marked paid.])
A worker can have many work records. Paid work history remains after the worker’s registration is deleted. Work dates include both the start and end date.
== 3.4 Roles and Permissions
The farmer screen provides Add Work and Payments tabs. The worker screen provides registration, personal details, payment records, and registration deletion. These are screen-level choices in the current project, rather than server-enforced access permissions.

== 3.5 Server Request Design
#table(columns: (24mm, 65mm, 1fr), inset: 5pt, [*Method*], [*Path*], [*Purpose*], [POST], [/api/workers], [Register worker.], [GET], [/api/workers], [List workers.], [GET], [/api/workers/:phone], [Get one worker.], [DELETE], [/api/workers/:phone], [Delete cleared registration.], [POST], [/api/works], [Save work.], [GET], [/api/works], [List work records.], [GET], [/api/works?phone=number], [List a worker’s records.], [PATCH], [/api/works/:id/pay], [Mark a pending record paid.])
== 3.6 Workflow
+ A worker logs in with a phone number and the fixed worker password.
+ A new worker enters a name, trade, and rate.
+ The farmer selects a registered worker. Trade and rate fill automatically.
+ The farmer enters work dates and quantity and checks the total.
+ The server checks values and overlapping dates before saving.
+ The farmer opens Payments and marks completed payments as paid.
+ The worker logs in again to view saved payment records.
+ The worker can delete registration after all pending payments are cleared.
== 3.7 Implementation Details
Models are kept in the server’s modules folder. Controllers check input and handle database operations. Routes connect request paths to controllers. Error handling returns readable messages.

React state controls the current page without a routing library. The browser uses fetch for requests and updates records only after a successful response. Work dates returned by the database are displayed as year, month, and day.

=== Main Code: Worker Model
The unique phone field prevents duplicate registration. The rate must be a finite number above zero.
#raw(read("code/worker.js"), lang: "javascript", block: true)

=== Main Code: Work Creation and Payment
The following code is copied from the work controller. The saved worker provides the rate and trade. The transaction protects the date check when requests arrive together.
#set text(size: 10pt)
#raw(read("code/work.js"), lang: "javascript", block: true)
#set text(size: 12pt)

=== Main Code: Browser Requests
This function sends requests, reads responses, and reports connection or server errors to the screen.
#raw(read("code/fetch.js"), lang: "javascript", block: true)
#chapter("4. Results")
== 4.1 Test Cases
The project was run locally using a separate MongoDB Atlas database for demonstration. The automated database test used its own temporary database. It completed successfully with nine passing checks, including the overall test and its eight cases. Eight separate validation tests also passed.
#table(columns: (1fr, 48mm), inset: 6pt, [*Test*], [*Observed result*], [Register the same phone twice.], [Rejected], [Send a false rate and amount when adding work.], [Saved worker rate used], [Add work on overlapping dates.], [Rejected], [Delete a worker with pending payments.], [Rejected], [Filter work records by phone.], [Correct records returned], [Pay one record with two simultaneous requests.], [Only one succeeded], [Add overlapping work simultaneously.], [Only one saved], [Delete a cleared registration.], [Deleted; history retained], [Send invalid dates, quantities, and rates.], [Rejected])
== 4.2 Observed Results
The server accepted valid registrations and work records. It calculated the amount from the saved rate and quantity. It prevented duplicate registrations, date overlap, and repeated payments. Paid records stayed available after registration deletion.

For the output demonstration, Ravi Kumar was registered for Planting at a rate of 5 rupees per plant. Work for 300 plants was recorded from 20 December to 21 December 2026. The payment record showed a pending amount of 1,500 rupees.

== 4.3 Screenshots of the Output
#shot("assets/login.png", [Login page with Farmer and Worker choices.])
#v(5mm)
#shot("assets/work.png", [Farmer page with the Add Work form.])

#shot("assets/payments.png", [Payments page showing the saved work and pending amount.])
These images were captured from the running project. Demonstration records were kept in a separate database.
#chapter("5. Conclusion")
== 5.1 Conclusion
Farm Worker Payment Tracker brings worker registration, work records, and payment status into one application. The farmer can check pending amounts and record payments. Workers can view their details and payment records.

The project shows how browser forms, server rules, and database records work together. Calculating amounts on the server helps keep saved values consistent. Date and payment checks prevent common record errors.
== 5.2 Future Enhancements
- Add individual passwords and server-side login checks.
- Add payment receipts that can be downloaded.
- Add search by worker name and work date.
- Add a report of payments for each month.
#chapter("6. References")
#block[
#set text(size: 11pt)
#set par(leading: 0.65em, spacing: 8pt)
#set enum(numbering: "1]", spacing: 8pt)
+ MongoDB Documentation. #link("https://www.mongodb.com/docs/")
+ Express Documentation. #link("https://expressjs.com/")
+ React Documentation. #link("https://react.dev/")
+ Node.js Documentation. #link("https://nodejs.org/docs/")
+ Mongoose Documentation. #link("https://mongoosejs.com/docs/")
+ Tailwind Documentation. #link("https://tailwindcss.com/docs/")

*Project source code:*\
#link("https://github.com/vishwajithkv/FarmTracker")
]
