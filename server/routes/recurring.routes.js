import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addRecurringTransaction,
    getAllRecurringTransactions
} from "../controllers/recurring.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addRecurringTransaction);
router.get("/", getAllRecurringTransactions);

export default router;