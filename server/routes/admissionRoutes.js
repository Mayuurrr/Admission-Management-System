import express from "express";
import {
  allocateSeat,
  confirmAdmission
} from "../controllers/admissionController.js";

const router = express.Router();

router.post("/allocate", allocateSeat);
router.post("/confirm", confirmAdmission);

export default router;