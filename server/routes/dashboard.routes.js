import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getSummary,
    getRecent
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/summary", getSummary);
router.get("/recent-transactions", getRecent);

export default router;