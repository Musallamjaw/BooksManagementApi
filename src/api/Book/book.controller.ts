import { NextFunction, Request, Response } from "express";
import Book from "../../models/Book";

const getAllBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const allBooks = await Book.find()
      .populate("Categories")
      .populate("Author");
    res.status(200).json(allBooks);
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { bookId } = req.params;
    const foundBook = await Book.findById(bookId)
      .populate("Categories")
      .populate("Author");
    res.status(200).json(foundBook);
  } catch (error) {
    next(error);
  }
};

const createBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title } = req.body;
    let pathName = "";
    if (req.file) {
      pathName = req.file.path;
    }
    const newBook = await Book.create({ title, image: pathName });
    res.status(201).json("Book created successfully");
  } catch (error) {
    next(error);
  }
};

const updateBookName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { bookId } = req.params;
    const { title } = req.body;
    const book = await Book.findByIdAndUpdate("bookId", title);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { bookId } = req.params;
    const book = await Book.findByIdAndDelete(bookId);
    res.status(200).json("Book was deleted successfully");
  } catch (error) {
    next(error);
  }
};

export { deleteBook, updateBookName, createBook, getBookById, getAllBooks };
