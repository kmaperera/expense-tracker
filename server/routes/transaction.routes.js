import express from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { addTransaction } from "../controllers/transaction.controller.js";

const router = express.Router();

router.use(authenticate);

router.post("/", addTransaction);

export default router;