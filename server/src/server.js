import app from "./app.js";
import { connectDB } from "./configs/db.js";
import Worker from "./modules/workerModel.js";
import Work from "./modules/workModel.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Connect to MongoDB
  try {
    await connectDB();
    console.log("MongoDB started");
    await Worker.init();
    await Work.init();

    app.listen(PORT, () => {
      console.log(`Server started at localhost:${PORT}`);
    });
  } catch (err) {
    console.log("Error while starting server: ", err);
  }
}

startServer();
