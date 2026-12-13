import express from "express";
import { createWorker, getWorkers, getWorker, deleteWorker } from "../controllers/workerController.js";

const router = express.Router();

router.post("/", createWorker);
router.get("/", getWorkers);
router.get("/:phone", getWorker);
router.delete("/:phone", deleteWorker);

export default router;
