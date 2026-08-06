import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    addTransaction,
    getAllTransactions,
    getTransaction,
    editTransaction,
    removeTransaction
    } from "../controllers/transaction.controller.js";

const router = express.Router();

router.use(authenticate);
router.post("/", addTransaction);
router.get("/", getAllTransactions);
router.get("/:id", getTransaction);
router.put("/:id", editTransaction);
router.delete("/:id", removeTransaction);

export default router;
