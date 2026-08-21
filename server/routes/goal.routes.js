import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addGoal,
    getAllGoals
} from "../controllers/goal.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addGoal);
router.get("/", getAllGoals);

export default router;