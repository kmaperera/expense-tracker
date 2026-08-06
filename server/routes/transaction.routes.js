import express from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { 
    addTransaction,
    getAllTransactions
    } from "../controllers/transaction.controller.js";

const router = express.Router();

router.use(authenticate);

router.post("/", addTransaction);
router.get("/", getAllTransactions);

export default router;