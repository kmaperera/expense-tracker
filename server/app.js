import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Expense Tracker API is running."
    });
});

app.use("/api/auth", authRoutes);
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found."
    });
});
app.use(errorHandler);

export default app;