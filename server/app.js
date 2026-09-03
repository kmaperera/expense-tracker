import express from "express";

import cors from "cors";

import morgan from "morgan";

import helmet from "helmet";

import rateLimit
    from "express-rate-limit";

import dotenv from "dotenv";


import authRoutes
    from "./routes/auth.routes.js";

import categoryRoutes
    from "./routes/category.routes.js";

import transactionRoutes
    from "./routes/transaction.routes.js";

import dashboardRoutes
    from "./routes/dashboard.routes.js";

import reportRoutes
    from "./routes/report.routes.js";

import budgetRoutes
    from "./routes/budget.routes.js";

import goalRoutes
    from "./routes/goal.routes.js";

import recurringRoutes
    from "./routes/recurring.routes.js";

import errorHandler
    from "./middleware/error.middleware.js";


dotenv.config();


const app = express();


const isProduction =
    process.env.NODE_ENV ===
    "production";


app.disable("etag");


/*
    Deployment platforms such as
    Render/Railway normally place
    the application behind a proxy.

    This helps Express and
    express-rate-limit identify
    client IP addresses correctly.
*/
if (isProduction) {

    app.set(
        "trust proxy",
        1
    );

}


/*
    Allowed frontend origins.

    Localhost remains available
    during development.

    CLIENT_URL will contain the
    deployed frontend URL later.
*/
const allowedOrigins = [

    "http://localhost:5173",

    process.env.CLIENT_URL

].filter(Boolean);


/*
    CORS Configuration
*/
app.use(
    cors({

        origin: (
            origin,
            callback
        ) => {

            /*
                Requests such as
                Postman do not always
                contain an Origin header.
            */
            if (!origin) {

                return callback(
                    null,
                    true
                );

            }


            if (
                allowedOrigins.includes(
                    origin
                )
            ) {

                return callback(
                    null,
                    true
                );

            }


            return callback(
                new Error(
                    "Not allowed by CORS."
                )
            );

        },

        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ],

        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]

    })
);


/*
    Security Headers
*/
app.use(
    helmet()
);


/*
    Request Body
*/
app.use(
    express.json({
        limit: "1mb"
    })
);


/*
    Request Logging
*/
app.use(
    morgan(
        isProduction
            ? "combined"
            : "dev"
    )
);


/*
    Disable caching for API responses
*/
app.use(
    "/api",
    (
        req,
        res,
        next
    ) => {

        res.set(
            "Cache-Control",
            "no-store"
        );


        next();

    }
);


/*
    General API Rate Limiter
*/
const apiLimiter =
    rateLimit({

        windowMs:
            15 * 60 * 1000,

        max:
            1000,

        standardHeaders:
            true,

        legacyHeaders:
            false,

        message: {

            success:
                false,

            message:
                "Too many requests. Please try again later."

        }

    });


/*
    Authentication Rate Limiter
*/
const authLimiter =
    rateLimit({

        windowMs:
            15 * 60 * 1000,

        max:
            50,

        standardHeaders:
            true,

        legacyHeaders:
            false,

        message: {

            success:
                false,

            message:
                "Too many authentication attempts. Please try again later."

        }

    });


/*
    Apply general limiter
*/
app.use(
    "/api",
    apiLimiter
);


/*
    Health Check
*/
app.get(
    "/",
    (
        req,
        res
    ) => {

        res.json({

            success:
                true,

            message:
                "Expense Tracker API is running."

        });

    }
);


/*
    API Routes
*/

app.use(
    "/api/auth",
    authLimiter,
    authRoutes
);


app.use(
    "/api/categories",
    categoryRoutes
);


app.use(
    "/api/transactions",
    transactionRoutes
);


app.use(
    "/api/dashboard",
    dashboardRoutes
);


app.use(
    "/api/reports",
    reportRoutes
);


app.use(
    "/api/budgets",
    budgetRoutes
);


app.use(
    "/api/goals",
    goalRoutes
);


app.use(
    "/api/recurring-transactions",
    recurringRoutes
);


/*
    Invalid Routes
*/
app.use(
    (
        req,
        res
    ) => {

        return res
            .status(404)
            .json({

                success:
                    false,

                message:
                    "Route not found."

            });

    }
);


/*
    Global Error Handler

    Keep this LAST.
*/
app.use(
    errorHandler
);


export default app;