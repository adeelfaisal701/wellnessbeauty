import "dotenv/config";
import cors from "cors";
import { randomBytes } from "node:crypto";
import express from "express";
import {
  addOrder,
  deleteOrder,
  getOrders,
  getProduct,
  getStats,
  updateOrderStatus,
  updateProduct,
} from "./store";
import type { Order } from "./types/domain";
import { getDatabase } from "./db";

const orderStatuses: Order["status"][] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

const app = express();
const port = Number(process.env.PORT || 4000);
const adminPassword = process.env.ADMIN_PASSWORD;
const adminSessions = new Set<string>();
const adminSessionCookie = "wellness_admin_session";
const allowedOrigins = (process.env.FRONTEND_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin is not allowed by CORS"));
    },
  })
);
app.use(express.json());

const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const sessionCookie = req.headers.cookie
    ?.split(";")
    .map((cookie) => cookie.trim().split("="))
    .find(([name]) => name === adminSessionCookie)?.[1];

  if (!sessionCookie || !adminSessions.has(sessionCookie)) {
    res.status(401).json({ error: "Admin authentication required" });
    return;
  }
  next();
};

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "wellness-beauty-backend" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/admin/login", (req, res) => {
  if (!adminPassword) {
    res.status(503).json({ error: "Admin authentication is not configured" });
    return;
  }
  if (typeof req.body.password !== "string" || req.body.password !== adminPassword) {
    res.status(401).json({ error: "Incorrect password" });
    return;
  }

  const session = randomBytes(32).toString("hex");
  adminSessions.add(session);
  res.setHeader(
    "Set-Cookie",
    `${adminSessionCookie}=${session}; HttpOnly; Path=/; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`
  );
  res.json({ authenticated: true });
});

app.post("/api/admin/logout", (req, res) => {
  const sessionCookie = req.headers.cookie
    ?.split(";")
    .map((cookie) => cookie.trim().split("="))
    .find(([name]) => name === adminSessionCookie)?.[1];
  if (sessionCookie) adminSessions.delete(sessionCookie);
  res.setHeader("Set-Cookie", `${adminSessionCookie}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`);
  res.json({ authenticated: false });
});

app.get("/api/products", (_req, res) => {
  res.json(getProduct());
});

app.put("/api/products", requireAdmin, (req, res) => {
  res.json(updateProduct(req.body));
});

app.get("/api/orders", requireAdmin, async (_req, res) => {
  const [orders, stats] = await Promise.all([getOrders(), getStats()]);
  res.json({ orders, stats });
});

app.post("/api/orders", async (req, res) => {
  const {
    customerName,
    customerEmail,
    customerPhone,
    customerAddress,
    quantity,
    totalPrice,
  } = req.body;

  const parsedQuantity = Number(quantity);
  if (
    typeof customerName !== "string" ||
    !customerName.trim() ||
    typeof customerPhone !== "string" ||
    !customerPhone.trim() ||
    typeof customerAddress !== "string" ||
    !customerAddress.trim() ||
    !Number.isInteger(parsedQuantity) ||
    parsedQuantity < 1
  ) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const product = getProduct();
  if (parsedQuantity > product.stock) {
    res.status(409).json({ error: "Requested quantity is out of stock" });
    return;
  }

  const order = await addOrder({
    customerName: customerName.trim(),
    customerEmail: typeof customerEmail === "string" ? customerEmail.trim() : "",
    customerPhone: customerPhone.trim(),
    customerAddress: customerAddress.trim(),
    quantity: parsedQuantity,
    totalPrice: product.price * parsedQuantity,
  });
  res.status(201).json(order);
});

app.patch("/api/orders/:id", requireAdmin, async (req, res) => {
  if (!orderStatuses.includes(req.body.status)) {
    res.status(400).json({ error: "Invalid order status" });
    return;
  }
  const order = await updateOrderStatus(req.params.id, req.body.status);
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json(order);
});

app.delete("/api/orders/:id", requireAdmin, async (req, res) => {
  if (!(await deleteOrder(req.params.id))) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json({ success: true });
});

const startServer = async () => {
  await getDatabase();
  app.listen(port, () => {
    message: `Wellness Beauty backend listening on port ${port}`
    console.log(`Wellness Beauty backend listening on port ${port}`);
  });
};

startServer().catch((error: unknown) => {
  console.error("Unable to connect to MongoDB or start the backend", error);
  process.exit(1);
});

export default app;
