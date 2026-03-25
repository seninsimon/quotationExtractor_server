import mongoose from "mongoose";

const quotationSchema = new mongoose.Schema({
  title: String,
  description: String,
  shareId: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Quotation", quotationSchema);