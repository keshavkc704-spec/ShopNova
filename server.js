const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const products = [
  { id: 1, name: "Everyday Backpack", price: 1800, category: "Accessories", emoji: "🎒", description: "A comfortable bag for school, work and travel." },
  { id: 2, name: "Classic Sneakers", price: 3200, category: "Shoes", emoji: "👟", description: "Simple everyday sneakers with a clean look." },
  { id: 3, name: "Wireless Headphones", price: 2500, category: "Electronics", emoji: "🎧", description: "Enjoy music and podcasts wherever you go." },
  { id: 4, name: "Water Bottle", price: 650, category: "Lifestyle", emoji: "🧴", description: "A reusable bottle for your daily routine." },
  { id: 5, name: "Wrist Watch", price: 2200, category: "Accessories", emoji: "⌚", description: "A timeless style for everyday outfits." },
  { id: 6, name: "Cotton T-shirt", price: 950, category: "Clothing", emoji: "👕", description: "A soft, easy-to-wear everyday T-shirt." }
];

app.get("/api/products", (req, res) => res.json(products));

app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body || {};
  if (!customer || !customer.name || !customer.phone || !customer.address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Please provide your name, phone, address and cart items." });
  }

  // Recalculate prices on the server; never trust prices sent by the browser.
  const orderItems = [];
  for (const item of items) {
    const product = products.find(p => p.id === Number(item.id));
    const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    if (product) orderItems.push({ id: product.id, name: product.name, price: product.price, quantity });
  }
  if (!orderItems.length) return res.status(400).json({ error: "No valid products in this order." });

  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderNumber = "DEMO-" + Date.now().toString().slice(-8);

  // Demo only: orders are acknowledged but not saved to a database.
  res.status(201).json({
    message: "Demo order received. No payment was collected and this order was not saved.",
    orderNumber,
    total,
    currency: "NPR"
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Shop running on port ${PORT}`);
});
