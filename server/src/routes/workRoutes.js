import express from "express";
import { createWork, getWorks, payWork } from "../controllers/workController.js";

const router = express.Router();

router.post("/", createWork);
router.get("/", getWorks);
router.patch("/:id/pay", payWork);

export default router;
