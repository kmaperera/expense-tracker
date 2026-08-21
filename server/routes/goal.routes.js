import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addGoal,
    getAllGoals,
    getGoal,
    editGoal,
    removeGoal,
    updateProgress,
    getGoalSummary
} from "../controllers/goal.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addGoal);
router.get("/", getAllGoals);
router.get("/summary", getGoalSummary);
router.patch("/:id/progress", updateProgress);
router.get("/:id", getGoal);
router.put("/:id", editGoal);
router.delete("/:id", removeGoal);

export default router;