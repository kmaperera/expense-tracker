import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addGoal
} from "../controllers/goal.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addGoal);

export default router;