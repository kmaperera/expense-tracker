import express from "express";

import {
    createBudgetController
} from "../controllers/budget.controller.js";

import {
    authenticate
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authenticate);

router.post(
    "/",
    createBudgetController
);

export default router;