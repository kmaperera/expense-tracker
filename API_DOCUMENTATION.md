# Expense Tracker API Documentation

## 1. Overview

The Expense Tracker API is a RESTful backend service built with Node.js, Express.js, and MySQL. It supports user authentication, transaction management, categories, dashboard statistics, reports, budgets, financial goals, and recurring transactions.

### Production Base URL

```text
https://expense-tracker.dockhosting.dev/api
```

### Local Development Base URL

```text
http://localhost:5000/api
```

### Health Check

```http
GET /
```

Production example:

```text
https://expense-tracker.dockhosting.dev/
```

Example response:

```json
{
  "success": true,
  "message": "Expense Tracker API is running."
}
```

---

## 2. Authentication

Most endpoints are protected and require a valid JSON Web Token (JWT).

Send the token in the request header:

```http
Authorization: Bearer <token>
```

Example:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

# 3. Authentication API

## 3.1 Register User

Creates a new user account.

```http
POST /auth/register
```

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

### Example Success Response

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Possible Errors

```text
400 Bad Request
409 Conflict
500 Internal Server Error
```

---

## 3.2 Login

Authenticates an existing user and returns a JWT token.

```http
POST /auth/login
```

### Request Body

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### Example Success Response

```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "<jwt-token>"
  }
}
```

### Possible Errors

```text
400 Bad Request
401 Unauthorized
500 Internal Server Error
```

---

## 3.3 Get Profile

Returns the authenticated user's profile.

```http
GET /auth/profile
```

### Authentication

Required.

### Example Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-09-01T10:00:00.000Z",
    "updated_at": "2026-09-01T10:00:00.000Z"
  }
}
```

---

## 3.4 Update Profile

Updates the authenticated user's name and email.

```http
PUT /auth/profile
```

### Authentication

Required.

### Request Body

```json
{
  "name": "John Smith",
  "email": "johnsmith@example.com"
}
```

---

## 3.5 Change Password

Changes the authenticated user's password.

```http
PUT /auth/change-password
```

### Authentication

Required.

### Request Body

```json
{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

`confirmPassword` is handled by the frontend and is not sent to the API.

---

# 4. Category API

All category endpoints require authentication.

## 4.1 Get Categories

```http
GET /categories
```

Optional filtering can include category type if supported by the implemented route.

Example:

```http
GET /categories?type=expense
```

Typical types:

```text
income
expense
```

---

## 4.2 Create Category

```http
POST /categories
```

### Request Body

```json
{
  "name": "Shopping",
  "type": "expense"
}
```

---

## 4.3 Update Category

```http
PUT /categories/:id
```

Example:

```http
PUT /categories/3
```

### Request Body

```json
{
  "name": "Online Shopping",
  "type": "expense"
}
```

---

## 4.4 Delete Category

```http
DELETE /categories/:id
```

Example:

```http
DELETE /categories/3
```

A category referenced by transactions or other dependent records may not be deletable.

---

# 5. Transaction API

All transaction endpoints require authentication.

## 5.1 Create Transaction

```http
POST /transactions
```

### Request Body

```json
{
  "categoryId": 1,
  "title": "Lunch",
  "amount": 1500,
  "description": "Restaurant lunch",
  "transactionDate": "2026-09-04"
}
```

Transaction type is obtained from the selected category rather than stored directly in the transaction record.

---

## 5.2 Get Transactions

```http
GET /transactions
```

Supports search, filtering, sorting, and pagination.

Example:

```http
GET /transactions?page=1&limit=10
```

Common query parameters may include:

```text
search
type
categoryId
startDate
endDate
sortBy
sortOrder
page
limit
```

---

## 5.3 Get Transaction by ID

```http
GET /transactions/:id
```

---

## 5.4 Update Transaction

```http
PUT /transactions/:id
```

### Request Body

```json
{
  "categoryId": 2,
  "title": "Updated Lunch",
  "amount": 1750,
  "description": "Updated transaction description",
  "transactionDate": "2026-09-04"
}
```

---

## 5.5 Delete Transaction

```http
DELETE /transactions/:id
```

---

# 6. Dashboard API

All dashboard endpoints require authentication.

## 6.1 Dashboard Summary

```http
GET /dashboard/summary
```

Returns the main financial summary for the authenticated user.

---

## 6.2 Recent Transactions

```http
GET /dashboard/recent-transactions
```

---

## 6.3 Expense by Category

```http
GET /dashboard/expense-by-category
```

---

## 6.4 Monthly Overview

```http
GET /dashboard/monthly-overview
```

---

# 7. Reports & Analytics API

All report endpoints require authentication.

## 7.1 Monthly Report

```http
GET /reports/monthly
```

Example:

```http
GET /reports/monthly?month=9&year=2026
```

The report can include summary totals, transactions, and category breakdown information.

---

## 7.2 Yearly Report

```http
GET /reports/yearly
```

Example:

```http
GET /reports/yearly?year=2026
```

---

## 7.3 Custom Date Range Report

```http
GET /reports/custom
```

Example:

```http
GET /reports/custom?startDate=2026-09-01&endDate=2026-09-30
```

---

## 7.4 Export CSV

```http
GET /reports/export/csv
```

Returns a downloadable CSV file.

---

## 7.5 Export PDF

```http
GET /reports/export/pdf
```

Returns a generated PDF report.

---

# 8. Budget API

All budget endpoints require authentication.

## 8.1 Create Budget

```http
POST /budgets
```

### Example Request Body

```json
{
  "categoryId": 1,
  "amount": 10000,
  "period": "monthly",
  "month": 9,
  "year": 2026
}
```

---

## 8.2 Get Budgets

```http
GET /budgets
```

---

## 8.3 Get Budget by ID

```http
GET /budgets/:id
```

---

## 8.4 Update Budget

```http
PUT /budgets/:id
```

---

## 8.5 Delete Budget

```http
DELETE /budgets/:id
```

---

## 8.6 Budget Progress

```http
GET /budgets/:id/progress
```

---

## 8.7 Budget Summary

```http
GET /budgets/summary
```

---

## 8.8 Budget vs Actual

```http
GET /budgets/budget-vs-actual
```

Typical values include budget amount, actual spending, variance, utilization percentage, and status.

---

## 8.9 Spending Alerts

```http
GET /budgets/alerts
```

Typical alert logic:

```text
Warning: budget usage is 80% or higher
Limit: budget usage reaches 100% or higher
```

---

# 9. Financial Goals API

All financial goal endpoints require authentication.

## 9.1 Create Goal

```http
POST /goals
```

### Example Request Body

```json
{
  "title": "Emergency Fund",
  "targetAmount": 100000,
  "currentAmount": 10000,
  "targetDate": "2026-12-31",
  "description": "Save for emergencies"
}
```

---

## 9.2 Get Goals

```http
GET /goals
```

---

## 9.3 Get Goal by ID

```http
GET /goals/:id
```

---

## 9.4 Update Goal

```http
PUT /goals/:id
```

---

## 9.5 Delete Goal

```http
DELETE /goals/:id
```

---

## 9.6 Update Goal Progress

```http
PUT /goals/:id/progress
```

### Example Request Body

```json
{
  "amount": 5000
}
```

---

## 9.7 Goal Summary

```http
GET /goals/summary
```

Typical summary values include total goals, completed goals, active goals, total target amount, total saved amount, and overall progress.

---

# 10. Recurring Transactions API

All recurring transaction endpoints require authentication.

## 10.1 Create Recurring Transaction

```http
POST /recurring-transactions
```

### Example Request Body

```json
{
  "categoryId": 1,
  "title": "Monthly Salary",
  "amount": 75000,
  "description": "Monthly salary income",
  "frequency": "monthly",
  "startDate": "2026-09-01",
  "endDate": null
}
```

Typical frequencies:

```text
daily
weekly
monthly
yearly
```

---

## 10.2 Get Recurring Transactions

```http
GET /recurring-transactions
```

Possible statuses include:

```text
DUE
UPCOMING
INACTIVE
ENDED
```

---

## 10.3 Get Recurring Transaction by ID

```http
GET /recurring-transactions/:id
```

---

## 10.4 Update Recurring Transaction

```http
PUT /recurring-transactions/:id
```

---

## 10.5 Delete Recurring Transaction

```http
DELETE /recurring-transactions/:id
```

---

## 10.6 Generate Due Transactions

```http
POST /recurring-transactions/generate-due
```

Creates standard transaction records for recurring transactions that are currently due.

---

## 10.7 Recurring Transaction Summary

```http
GET /recurring-transactions/summary
```

Typical summary fields include:

```text
totalRecurringTransactions
activeRecurringTransactions
inactiveRecurringTransactions
dueRecurringTransactions
upcomingRecurringTransactions
endedRecurringTransactions
totalRecurringIncome
totalRecurringExpense
```

---

# 11. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| `200` | Request completed successfully |
| `201` | Resource created successfully |
| `400` | Invalid request or validation error |
| `401` | Authentication required or token invalid |
| `403` | Access forbidden |
| `404` | Resource or route not found |
| `409` | Resource conflict, such as duplicate data |
| `429` | Too many requests |
| `500` | Internal server error |

---

# 12. Error Response Format

Example:

```json
{
  "success": false,
  "message": "Something went wrong."
}
```

Validation errors may return more specific messages.

---

# 13. Rate Limiting

The API uses general and authentication-specific rate limiting.

Example rate-limit response:

```json
{
  "success": false,
  "message": "Too many requests. Please try again later."
}
```

---

# 14. Security

The backend includes:

- JWT authentication
- bcrypt password hashing
- Helmet security headers
- CORS protection
- API rate limiting
- Authentication-specific rate limiting
- User-scoped database queries
- Environment-variable based configuration

Sensitive values such as database credentials and JWT secrets are not stored in source code.

---

# 15. Date Format

Application calendar dates use:

```text
YYYY-MM-DD
```

Example:

```text
2026-09-04
```

---

# 16. Currency

The frontend displays monetary values in Sri Lankan Rupees.

Example:

```text
Rs. 1,500.00
```

---

# 17. Testing Protected Endpoints with Postman

1. Login using `POST /auth/login`.
2. Copy the returned JWT token.
3. Open the request's Authorization tab in Postman.
4. Select `Bearer Token`.
5. Paste the token.
6. Send the protected request.

---

# 18. Production Architecture

```text
React + Vite Frontend (Vercel)
        |
        | HTTPS
        v
Node.js + Express API (DockHosting)
        |
        | MySQL
        v
Aiven MySQL Database
```

Backend URL:

```text
https://expense-tracker.dockhosting.dev
```

API Base URL:

```text
https://expense-tracker.dockhosting.dev/api
```

---

# 19. Main Endpoint Summary

| Module | Method | Endpoint |
|---|---|---|
| Authentication | POST | `/auth/register` |
| Authentication | POST | `/auth/login` |
| Authentication | GET | `/auth/profile` |
| Authentication | PUT | `/auth/profile` |
| Authentication | PUT | `/auth/change-password` |
| Categories | GET | `/categories` |
| Categories | POST | `/categories` |
| Categories | PUT | `/categories/:id` |
| Categories | DELETE | `/categories/:id` |
| Transactions | GET | `/transactions` |
| Transactions | POST | `/transactions` |
| Transactions | GET | `/transactions/:id` |
| Transactions | PUT | `/transactions/:id` |
| Transactions | DELETE | `/transactions/:id` |
| Dashboard | GET | `/dashboard/summary` |
| Dashboard | GET | `/dashboard/recent-transactions` |
| Dashboard | GET | `/dashboard/expense-by-category` |
| Dashboard | GET | `/dashboard/monthly-overview` |
| Reports | GET | `/reports/monthly` |
| Reports | GET | `/reports/yearly` |
| Reports | GET | `/reports/custom` |
| Reports | GET | `/reports/export/csv` |
| Reports | GET | `/reports/export/pdf` |
| Budgets | POST | `/budgets` |
| Budgets | GET | `/budgets` |
| Budgets | GET | `/budgets/:id` |
| Budgets | PUT | `/budgets/:id` |
| Budgets | DELETE | `/budgets/:id` |
| Budgets | GET | `/budgets/:id/progress` |
| Budgets | GET | `/budgets/summary` |
| Budgets | GET | `/budgets/budget-vs-actual` |
| Budgets | GET | `/budgets/alerts` |
| Goals | POST | `/goals` |
| Goals | GET | `/goals` |
| Goals | GET | `/goals/:id` |
| Goals | PUT | `/goals/:id` |
| Goals | DELETE | `/goals/:id` |
| Goals | PUT | `/goals/:id/progress` |
| Goals | GET | `/goals/summary` |
| Recurring Transactions | POST | `/recurring-transactions` |
| Recurring Transactions | GET | `/recurring-transactions` |
| Recurring Transactions | GET | `/recurring-transactions/:id` |
| Recurring Transactions | PUT | `/recurring-transactions/:id` |
| Recurring Transactions | DELETE | `/recurring-transactions/:id` |
| Recurring Transactions | POST | `/recurring-transactions/generate-due` |
| Recurring Transactions | GET | `/recurring-transactions/summary` |

---

## Notes

- Protected endpoints require a valid JWT token.
- User-specific records are scoped to the authenticated user.
- API responses are JSON except CSV/PDF export endpoints.
- Exact validation rules and optional query parameters are defined by the backend validators and route handlers.
