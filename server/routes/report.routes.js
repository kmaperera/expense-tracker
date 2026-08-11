import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getMonthlyReport,
    getYearlyReport,
    getCustomDateRangeReport
} from "../controllers/report.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/monthly", getMonthlyReport);
router.get("/yearly", getYearlyReport);
router.get("/custom", getCustomDateRangeReport);

export default router;