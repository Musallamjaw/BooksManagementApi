import { NextFunction, Request, Response } from "express";
import Category from "../../models/Category";

const getAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allCategories = await Category.find();
    res.status(200).json(allCategories);
  } catch (error) {
    next(error);
  }
};

const getCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const foundCategory = await Category.findById(categoryId);
    res.status(200).json(foundCategory);
  } catch (error) {
    next(error);
  }
};

const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.body;
    const newCategory = await Category.create({ name });
    res.status(201).json("Category created successfully");
  } catch (error) {
    next(error);
  }
};

const updateCategoryName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const { name } = req.body;
    const category = await Category.findByIdAndUpdate("categoryId", name);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const category = await Category.findByIdAndDelete(categoryId);
    res.status(200).json("Category was deleted successfully");
  } catch (error) {
    next(error);
  }
};

export {
  deleteCategory,
  updateCategoryName,
  createCategory,
  getCategoryById,
  getAllCategories,
};
