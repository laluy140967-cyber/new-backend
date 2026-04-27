import express from "express";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/user.route.js";
import otpRouter from "./routes/otp.route.js";
import categoryRoutes from "./routes/category.routes.js";

import cors from 'cors'

const app = express();

// database connect
connectDB();

// middleware
app.use(cors())
app.use(express.json());

// routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/otp", otpRouter);  
app.use("/api/v1/categories", categoryRoutes);  


// test route
app.get("/", (req, res) => {
  res.json({
    message: "server is running successfully",
    success: true,
  });
});

// server start
app.listen(4000, () => {
  console.log("server is running on port 4000");
});