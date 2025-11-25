import { NextFunction, Request, Response } from "express";
import Author from "../../models/Author";

const getAllAuthors = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allAuthors = await Author.find().populate("Books");
    res.status(200).json(allAuthors);
  } catch (error) {
    next(error);
  }
};

const getAuthorById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { authorId } = req.params;
    const foundAuthor = await Author.findById(authorId);
    res.status(200).json(foundAuthor);
  } catch (error) {
    next(error);
  }
};

const createAuthor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, country } = req.body;
    const newAuthor = await Author.create({ name, country });
    res.status(201).json("Author created successfully");
  } catch (error) {
    next(error);
  }
};

const updateAuthorName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { authorId } = req.params;
    const { name } = req.body;
    const author = await Author.findByIdAndUpdate("authorId", name);
    res.status(200).json(author);
  } catch (error) {
    next(error);
  }
};

const deleteAuthor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { authorId } = req.params;
    const author = await Author.findByIdAndDelete(authorId);
    res.status(200).json("Author was deleted successfully");
  } catch (error) {
    next(error);
  }
};

export {
  deleteAuthor,
  updateAuthorName,
  createAuthor,
  getAuthorById,
  getAllAuthors,
};
