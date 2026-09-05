// server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";


//import connectDB from "./db.js";  // Correct relative path

// Import routes
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// =========================
// Middleware
// =========================
const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").filter(Boolean);
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : true }));
app.use(express.json()); // Parse JSON

// =========================
// Connect to MongoDB
// =========================
connectDB();

// =========================
// Routes
// =========================
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/orders", orderRoutes);

// =========================
// Root route
// =========================
app.get("/", (req, res) => {
  res.send("🚀 Trendiva Backend is running!");
});

// =========================
// Start server
// =========================
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
