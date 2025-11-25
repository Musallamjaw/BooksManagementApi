import { model, Schema } from "mongoose";

const bookSchema = new Schema({
  title: { type: String, required: true },
  image: { type: String },
  Author: { type: Schema.Types.ObjectId, ref: "Author", required: true },
  Categories: [{ type: Schema.Types.ObjectId, ref: "Category" }],
});

const Book = model("Book", bookSchema);

export default Book;
