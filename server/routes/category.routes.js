import express from "express";

import { authenticate } from "../middleware/auth.middleware.js";

// import {
//     getCategories,
//     getCategoryType
// } from "../controllers/category.controller.js";

const router = express.Router();

router.use(authenticate);

// router.get("/", getCategories);

// router.get("/type/:type", getCategoryType);

export default router;