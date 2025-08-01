import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

// Connect to DB
connectDB();

// Routes
app.use("/api/items", itemRoutes);

// Server listen
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
