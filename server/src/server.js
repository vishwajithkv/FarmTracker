import app from "./app.js";
import { connectDB } from "./configs/db.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Connect to MongoDB
  try {
    await connectDB();
    console.log('MongoDB started');

    app.listen(PORT, () => {
      console.log(`Server started at localhost:${PORT}`);
    });
  } catch (err) {
    console.log("Error while starting server: ", err);
  }
}

startServer();
