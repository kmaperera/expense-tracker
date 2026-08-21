import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addRecurringTransaction
} from "../controllers/recurring.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addRecurringTransaction);

export default router;