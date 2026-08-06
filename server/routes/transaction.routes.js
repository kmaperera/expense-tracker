import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    addTransaction,
    getAllTransactions,
    getTransaction
    } from "../controllers/transaction.controller.js";

const router = express.Router();

router.use(authenticate);
router.post("/", addTransaction);
router.get("/", getAllTransactions);
router.get("/:id", getTransaction);

export default router;