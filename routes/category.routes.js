import express from 'express'
const router = express.Router();

import { createCategory ,getCategory ,getCategoryById,updateCategory,deleteCategory } from "../controllers/category.controller.js";

// CRUD routes
router.post("/create", createCategory);
router.get("/all", getCategory);
router.get("/get/:id", getCategory);
router.put("/update/:id", updateCategory);
router.delete("/delete/:id", deleteCategory)

export  default router;