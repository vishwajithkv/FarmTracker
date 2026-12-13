import express from "express";
import cors from "cors";
import workerRoutes from "./routes/workerRoutes.js";
import workRoutes from "./routes/workRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/hello", (req, res) => {
  res.send("Hello world");
});

app.use("/api/workers", workerRoutes);
app.use("/api/works", workRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use(errorHandler);

export default app;
