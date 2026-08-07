import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getSummary,
    getRecent,
    getExpenseCategories,
    getMonthly
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/summary", getSummary);
router.get("/recent-transactions", getRecent);
router.get("/expense-by-category", getExpenseCategories);
router.get("/monthly-overview", getMonthly);

export default router;