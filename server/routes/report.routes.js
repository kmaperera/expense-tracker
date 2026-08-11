import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getMonthlyReport,
    getYearlyReport,
    getCustomDateRangeReport,
    exportTransactionsCSV,
    exportTransactionsPDF
} from "../controllers/report.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/monthly", getMonthlyReport);
router.get("/yearly", getYearlyReport);
router.get("/custom", getCustomDateRangeReport);
router.get("/export/csv", exportTransactionsCSV);
router.get("/export/pdf", exportTransactionsPDF);

export default router;