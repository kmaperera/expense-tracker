# Expense Tracker

A full-stack personal finance management application built with React, Node.js, Express, and MySQL.

The application helps users manage income and expenses, organize categories, monitor budgets, track financial goals, create recurring transactions, and generate financial reports and analytics.

## Live Demo

Frontend:

[Open Expense Tracker](https://expense-tracker-ochre-eta-86.vercel.app)

Backend API:

[Expense Tracker API](https://expense-tracker.dockhosting.dev)

API Documentation:

[View API Documentation](API_DOCUMENTATION.md)

## Features

- User registration and login
- JWT-based authentication
- Profile management
- Password change
- Income and expense transaction management
- Custom income and expense categories
- Search, filter, sort, and paginate transactions
- Dashboard financial summary
- Recent transaction overview
- Monthly income vs expense visualization
- Expense-by-category visualization
- Monthly financial reports
- Yearly financial reports
- Custom date range reports
- CSV export
- PDF export
- Budget creation and management
- Budget progress tracking
- Budget vs actual comparison
- Spending alerts
- Financial goal management
- Goal progress tracking
- Recurring transaction management
- Automatic generation of due recurring transactions
- Responsive desktop, tablet, and mobile interface
- Loading, error, and empty states
- Production deployment with separate frontend, backend, and database services

---

## Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Transactions

![Transactions](screenshots/transactions.png)

### Reports & Analytics

![Reports](screenshots/reports.png)

### Budget Management

![Budgets](screenshots/budgets.png)

### Financial Goals

![Financial Goals](screenshots/goals.png)

### Recurring Transactions

![Recurring Transactions](screenshots/recurring-transactions.png)

### Profile & Settings

![Profile](screenshots/profile.png)

### Authentication

![Login](screenshots/login.png)


## Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Bootstrap
- React Bootstrap
- Recharts

### Backend

- Node.js
- Express.js
- MySQL2
- JWT
- bcrypt
- Joi
- Helmet
- express-rate-limit
- Morgan
- PDFKit
- json2csv

### Database

- MySQL
- MySQL Workbench

### Deployment

- Vercel — frontend
- DockHosting — backend
- Aiven — MySQL database

---

## Project Structure

```text
expense-tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── database/
│   ├── 01_create_database.sql
│   ├── 02_create_tables.sql
│   └── 03_insert_default_data.sql
│
├── API_DOCUMENTATION.md
└── README.md
```

> The exact database folder/file names may differ slightly depending on the final repository structure.

---

## Main Modules

### Authentication

Users can:

- Register
- Login
- Access protected routes
- View profile details
- Update name and email
- Change password
- Logout

Passwords are securely hashed using bcrypt and protected API routes require JWT authentication.

---

### Categories

Users can:

- View categories
- Create categories
- Update categories
- Delete unused categories
- Organize categories as income or expense

Transaction type is determined through the associated category.

---

### Transactions

Users can:

- Add income and expense transactions
- View transaction history
- Update transactions
- Delete transactions
- Search transactions
- Filter transactions
- Sort transactions
- Paginate large result sets

Each transaction includes information such as:

```text
title
amount
description
transaction date
category
category type
```

---

### Dashboard

The dashboard provides an overview of the user's finances, including:

- Total income
- Total expenses
- Current balance
- Recent transactions
- Expense breakdown by category
- Monthly income vs expense chart

---

### Reports and Analytics

Users can generate:

- Monthly reports
- Yearly reports
- Custom date range reports

Reports can include:

- Income totals
- Expense totals
- Balance
- Transaction lists
- Category breakdowns
- Monthly breakdowns

Users can also export report data as:

- CSV
- PDF

---

### Budget Management

Users can:

- Create budgets
- View budgets
- Update budgets
- Delete budgets
- Monitor budget progress
- Compare budgeted amounts against actual spending
- View budget summaries
- Receive spending alerts

Alert logic includes warnings when spending approaches or exceeds configured limits.

---

### Financial Goals

Users can:

- Create financial goals
- Update goals
- Delete goals
- Add progress/savings
- Track goal completion
- View overall goal statistics

Goal information may include:

```text
target amount
current amount
target date
progress percentage
status
```

---

### Recurring Transactions

Users can:

- Create recurring income or expenses
- Update recurring transactions
- Delete recurring transactions
- View recurring transaction status
- Generate due transactions
- View recurring transaction summaries

Supported recurrence patterns include:

```text
daily
weekly
monthly
yearly
```

Typical statuses include:

```text
DUE
UPCOMING
INACTIVE
ENDED
```

---

## API Documentation

Detailed API documentation is available in:

```text
API_DOCUMENTATION.md
```

Production API base URL:

```text
https://expense-tracker.dockhosting.dev/api
```

Protected endpoints require:

```http
Authorization: Bearer <token>
```

---

## Local Development Setup

### Prerequisites

Install:

- Node.js
- npm
- MySQL Server
- MySQL Workbench
- Git

---

## 1. Clone the Repository

```bash
git clone <your-repository-url>
cd expense-tracker
```

Replace `<your-repository-url>` with the actual GitHub repository URL.

---

## 2. Database Setup

Open MySQL Workbench.

Create or select the local Expense Tracker database and run the SQL scripts from the database folder.

Example:

```text
01_create_database.sql
02_create_tables.sql
03_insert_default_data.sql
```

Make sure all required tables are created.

Main tables include:

```text
users
categories
transactions
budgets
financial_goals
recurring_transactions
```

---

## 3. Backend Setup

Go to the backend folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a local `.env` file inside the `server` folder.

Example configuration:

```env
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=expense_tracker

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

CLIENT_URL=http://localhost:5173
```

Use the environment variable names required by the backend code.

Do not commit real passwords or JWT secrets to GitHub.

Start the development server:

```bash
npm run dev
```

Default local backend URL:

```text
http://localhost:5000
```

Default local API URL:

```text
http://localhost:5000/api
```

---

## 4. Frontend Setup

Open a second terminal.

From the project root:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start Vite:

```bash
npm run dev
```

Default frontend URL:

```text
http://localhost:5173
```

The frontend uses the local API fallback:

```text
http://localhost:5000/api
```

unless `VITE_API_BASE_URL` is configured.

---

## Production Build

To build the frontend for production:

```bash
cd client
npm run build
```

Vite generates the production files inside:

```text
client/dist
```

---

## Available Scripts

### Backend

Run development server:

```bash
npm run dev
```

Run production server:

```bash
npm start
```

### Frontend

Run development server:

```bash
npm run dev
```

Build production bundle:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

---

## Environment Variables

### Backend

The backend uses environment variables such as:

```text
NODE_ENV
DB_HOST
DB_PORT
DB_USER
DB_PASSWORD
DB_NAME
JWT_SECRET
JWT_EXPIRES_IN
CLIENT_URL
PORT
```

`PORT` is supplied automatically by the production hosting platform.

### Frontend

The frontend uses:

```text
VITE_API_BASE_URL
```

Production value:

```text
https://expense-tracker.dockhosting.dev/api
```

---

## Security

The project includes several security measures:

- Password hashing with bcrypt
- JWT authentication
- Protected backend routes
- User-scoped database queries
- Helmet HTTP security headers
- General API rate limiting
- Authentication-specific rate limiting
- CORS origin restrictions
- Environment-based secret management
- No database passwords or JWT secrets committed to the repository

---

## API Rate Limiting

The backend applies:

- General API rate limiting
- Stricter authentication rate limiting

When the limit is exceeded, the API returns an error similar to:

```json
{
  "success": false,
  "message": "Too many requests. Please try again later."
}
```

---

## Responsive Design

The frontend was designed and tested for:

```text
Desktop
Laptop
Tablet
Mobile
Small mobile devices
```

Responsive behavior includes:

- Desktop sidebar
- Mobile off-canvas navigation
- Responsive dashboard cards
- Responsive charts
- Scrollable data tables
- Mobile-friendly forms
- Responsive modals
- Stacked mobile action buttons
- Responsive authentication pages

---

## Deployment Architecture

```text
┌─────────────────────────────┐
│        React + Vite         │
│          Frontend           │
│           Vercel            │
└──────────────┬──────────────┘
               │
               │ HTTPS
               ▼
┌─────────────────────────────┐
│      Node.js + Express      │
│        REST Backend         │
│        DockHosting          │
└──────────────┬──────────────┘
               │
               │ MySQL
               ▼
┌─────────────────────────────┐
│          Aiven              │
│        MySQL Database       │
└─────────────────────────────┘
```

---

## Production Backend

Health check:

```text
https://expense-tracker.dockhosting.dev
```

API base:

```text
https://expense-tracker.dockhosting.dev/api
```

Expected health response:

```json
{
  "success": true,
  "message": "Expense Tracker API is running."
}
```

---

## Testing

The project was tested throughout development using:

- Postman
- Browser developer tools
- MySQL Workbench
- Local frontend/backend integration
- Production frontend/backend integration
- Responsive viewport testing

Key tested areas include:

- Registration and login
- Protected routes
- Transactions
- Categories
- Dashboard
- Reports
- Budgets
- Financial goals
- Recurring transactions
- Profile management
- Production API connectivity

A final regression-testing phase can be performed after deployment.

---

## Error Handling

The frontend includes reusable states for:

- Loading
- Errors
- Empty results

The Axios client also handles unauthorized `401` responses by clearing authentication data and redirecting the user to the login page.

---

## Date Handling

Exact financial transaction dates use:

```text
YYYY-MM-DD
```

The application avoids unnecessary JavaScript timezone conversion for these calendar dates.

---

## Currency

Financial values are displayed in Sri Lankan Rupees.

Example:

```text
Rs. 1,500.00
```

---

## Future Improvements

Possible future improvements include:

- Automated backend and frontend tests
- Swagger / OpenAPI documentation
- Email notifications for budget alerts
- More advanced recurring transaction scheduling
- Additional report filters
- Dark mode across the full application
- Progressive Web App support
- Performance optimization and frontend code splitting
- CI/CD testing workflows
- Custom production domain

---

## Author

Computer Science undergraduate project.

---

## License

This project is intended for educational and portfolio purposes.
