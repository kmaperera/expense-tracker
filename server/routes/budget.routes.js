import express from "express";

import {
    addBudget,
    getAllBudgets,
    getBudget
} from "../controllers/budget.controller.js";

import {
    authenticate
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authenticate);

router.post("/", addBudget);
router.get("/", getAllBudgets);
router.get("/:id", getBudget);

export default router;