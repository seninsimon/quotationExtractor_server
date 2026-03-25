import express from "express";
import {
  createQuotation,
  getAllQuotations,
  getQuotationByShareId
} from "../controllers/quotationController.js";

const router = express.Router();

router.post("/", createQuotation);
router.get("/:shareId", getQuotationByShareId);
router.get("/", getAllQuotations);

export default router;