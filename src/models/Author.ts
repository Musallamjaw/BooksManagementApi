import { model, Schema } from "mongoose";

const authorSchema = new Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  Books: [{ type: Schema.Types.ObjectId, ref: "Book" }],
});

const Author = model("Author", authorSchema);

export default Author;
