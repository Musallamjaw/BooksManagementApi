import { Router } from "express";
import {
  deleteBook,
  updateBookName,
  createBook,
  getBookById,
  getAllBooks,
} from "./book.controller";
import upload from "../../middlewares/multer";

const bookRouter = Router();

bookRouter.get("/", getAllBooks);
bookRouter.get("/:authorId", getBookById);
bookRouter.post("/", upload.single("image"), createBook);
bookRouter.put("/:authorId", updateBookName);
bookRouter.delete("/:authorId", deleteBook);

export default bookRouter;
