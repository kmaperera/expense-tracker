import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { 
    getCategories,
    getCategoriesByType,
    addCategory,
    editCategory
} from "../controllers/category.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getCategories);
router.get("/type/:type", getCategoriesByType);
router.post("/", addCategory);
router.put("/:id", editCategory);

export default router;