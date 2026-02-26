import express from "express";
import {
  createApplicant,
  updateFeeStatus,
  updateDocumentStatus
} from "../controllers/applicantController.js";

const router = express.Router();

router.post("/", createApplicant);
router.put("/:id/fee", updateFeeStatus);
router.put("/:id/document", updateDocumentStatus);

export default router;