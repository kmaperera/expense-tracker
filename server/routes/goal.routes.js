import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addGoal,
    getAllGoals,
    getGoal
} from "../controllers/goal.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addGoal);
router.get("/", getAllGoals);
router.get("/:id", getGoal);

export default router;