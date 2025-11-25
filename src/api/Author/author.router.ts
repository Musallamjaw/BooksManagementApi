import { Router } from "express";
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthorName,
  deleteAuthor,
} from "./author.controller";

const authorRouter = Router();

authorRouter.get("/", getAllAuthors);
authorRouter.get("/:authorId", getAuthorById);
authorRouter.post("/", createAuthor);
authorRouter.put("/:authorId", updateAuthorName);
authorRouter.delete("/:authorId", deleteAuthor);

export default authorRouter;
