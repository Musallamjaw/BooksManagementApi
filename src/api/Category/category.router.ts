import { Router } from "express";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategoryName,
  deleteCategory,
} from "./category.controller";

const categoryRouter = Router();

categoryRouter.get("/", getAllCategories);
categoryRouter.get("/:authorId", getCategoryById);
categoryRouter.post("/", createCategory);
categoryRouter.put("/:categoryId", updateCategoryName);
categoryRouter.delete("/:categoryId", deleteCategory);

export default categoryRouter;
