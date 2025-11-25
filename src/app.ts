import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import path from "path";
import errorHandler from "./middlewares/errorHandler";
import notFoundHandler from "./middlewares/notFoundHandler";
import authorRouter from "./api/Author/author.router";
import categoryRouter from "./api/Category/category.router";
import bookRouter from "./api/Book/book.routers";

dotenv.config();
const app = express();

app.use(morgan("dev"));
app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/author", authorRouter);
app.use("/category", categoryRouter);
app.use("/book", bookRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log("Server is running..");
});
