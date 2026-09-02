import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import categoryRoutes from "./routes/category.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import reportRoutes from "./routes/report.routes.js";
import budgetRoutes from "./routes/budget.routes.js";
import goalRoutes from "./routes/goal.routes.js";
import recurringRoutes from "./routes/recurring.routes.js";

const app = express();
app.disable("etag");

app.use(
    "/api",
    (req, res, next) => {

        res.set(
            "Cache-Control",
            "no-store"
        );

        next();

    }
);

// Security Headers
app.use(helmet());

// General API Rate Limiter
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// Authentication Rate Limiter

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many authentication attempts. Please try again later."
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api", apiLimiter);

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Expense Tracker API is running."
    });
});

// Auth Routes
app.use(
    "/api/auth",
    authLimiter,
    authRoutes
);

// Category Routes
app.use("/api/categories", categoryRoutes);

// Transaction Routes
app.use("/api/transactions", transactionRoutes);

// Dashboard Routes
app.use("/api/dashboard", dashboardRoutes);

// Report Routes
app.use("/api/reports", reportRoutes);

// Budget Routes
app.use("/api/budgets", budgetRoutes);

// Goal Routes
app.use("/api/goals", goalRoutes);

// Recurring Transaction Routes
app.use("/api/recurring-transactions", recurringRoutes);

// Error Handler
app.use(errorHandler);

// Invalid Routes
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

export default app;