import express from "express";
import {
  submitResponse,
  getResponses,
  updateStatus
} from "../controllers/responseController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/:shareId", upload.single("file"), submitResponse);
router.get("/quotation/:quotationId", getResponses);
router.put("/:id/status", updateStatus);

export default router;