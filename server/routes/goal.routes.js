import express from "express";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    addGoal,
    getAllGoals,
    getGoal,
    editGoal
} from "../controllers/goal.controller.js";


const router = express.Router();

router.use(authenticate);

router.post("/", addGoal);
router.get("/", getAllGoals);
router.get("/:id", getGoal);
router.put("/:id", editGoal);

export default router;