import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addRecurringTransaction,
    getAllRecurringTransactions,
    getRecurringTransaction,
    editRecurringTransaction,
    removeRecurringTransaction,
    generateDue,
    getRecurringSummary
} from "../controllers/recurring.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addRecurringTransaction);
router.get("/", getAllRecurringTransactions);
router.get("/summary", getRecurringSummary);
router.post("/generate-due", generateDue);
router.get("/:id", getRecurringTransaction);
router.put("/:id", editRecurringTransaction);
router.delete("/:id", removeRecurringTransaction);

export default router;