import mongoose from "mongoose";

const responseSchema = new mongoose.Schema({
  quotationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quotation"
  },
  supplierName: String,
  email: String,
  contact: String, 
  amount: Number,
  notes: String,
  textQuote: String,
  file: String,
  status: {
    type: String,
    enum: ["pending", "reviewed", "selected"],
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("Response", responseSchema);