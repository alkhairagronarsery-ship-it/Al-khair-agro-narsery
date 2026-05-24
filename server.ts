import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://alkhairagronarsery:rafixahmed20008@alkhairnarsery.6qhxgzz.mongodb.net/?retryWrites=true&w=majority&appName=alkhairnarsery";

let isMongoConnected = false;

if (MONGODB_URI && (MONGODB_URI.startsWith("mongodb://") || MONGODB_URI.startsWith("mongodb+srv://"))) {
  mongoose.connect(MONGODB_URI)
    .then(() => {
      console.log("Connected to MongoDB");
      isMongoConnected = true;
    })
    .catch((err) => console.error("MongoDB connection error:", err));
} else {
  console.log("No valid MONGODB_URI provided. Falling back to in-memory storage.");
}

const OrderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  district: { type: String, required: true },
  deliveryType: { type: String, required: true },
  deliveryCharge: { type: Number, required: true },
  note: String,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

// In-memory fallback
const memoryOrders: any[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API ROUTES
  app.post("/api/orders", async (req, res) => {
    try {
      if (isMongoConnected) {
        const order = new Order(req.body);
        await order.save();
        res.status(201).json({ success: true, order });
      } else {
        const newOrder = { ...req.body, _id: Date.now().toString(), createdAt: new Date() };
        memoryOrders.push(newOrder);
        res.status(201).json({ success: true, order: newOrder, fallback: true });
      }
    } catch (error) {
      console.error("Order save error:", error);
      res.status(500).json({ success: false, message: "Failed to save order" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    const pwd = req.headers.authorization;
    if (pwd !== "adminalkhirnarsery20008") {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    try {
      if (isMongoConnected) {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json({ success: true, orders });
      } else {
        // Sort in-memory latest first
        const sorted = [...memoryOrders].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        res.json({ success: true, orders: sorted, fallback: true });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to fetch orders" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
