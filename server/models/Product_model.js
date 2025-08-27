import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" ||'general' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Product", productSchema);