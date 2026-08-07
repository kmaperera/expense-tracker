import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getSummary,
    getRecent,
    getExpenseCategories
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/summary", getSummary);
router.get("/recent-transactions", getRecent);
router.get("/expense-by-category", getExpenseCategories);

export default router;