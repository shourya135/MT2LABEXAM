import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

// Initial grocery items
let items = [
  {
    id: 1,
    name: "Basmati Rice",
    category: "Grains",
    unit: "1 kg",
    price: 120,
    stock: 50
  },
  {
    id: 2,
    name: "Toor Dal",
    category: "Pulses",
    unit: "1 kg",
    price: 160,
    stock: 5
  },
  {
    id: 3,
    name: "Butter",
    category: "Dairy",
    unit: "100 g",
    price: 56,
    stock: 30
  }
];

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Neighbourhood Grocery Store</title></head>
      <body>
        <h1>Welcome to Neighbourhood Grocery Store</h1>
        <p>Fresh groceries at affordable prices!</p>
      </body>
    </html>
  `);
});

app.get("/timings", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Store Timings</title></head>
      <body>
        <h1>Neighbourhood Grocery Store</h1>
        <h2>Opening Hours</h2>
        <p>Monday to Saturday: 9 AM - 9 PM</p>
        <p>Sunday: 10 AM - 6 PM</p>
      </body>
    </html>
  `);
});

// Q2: JSON responses
app.get("/items", (req, res) => {
  res.status(200).json(items);
});

// Keep this route before /items/:id
app.get("/items/low-stock", (req, res) => {
  const lowStockItems = items.filter((item) => item.stock < 10);
  res.status(200).json(lowStockItems);
});

app.get("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((currentItem) => currentItem.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  return res.status(200).json(item);
});

// Q3: Add an item
app.post("/items", (req, res) => {
  const { id, name, category, unit, price, stock } = req.body ?? {};

  const valid =
    Number.isInteger(id) &&
    typeof name === "string" && name.trim() !== "" &&
    typeof category === "string" && category.trim() !== "" &&
    typeof unit === "string" && unit.trim() !== "" &&
    typeof price === "number" && Number.isFinite(price) && price > 0 &&
    typeof stock === "number" && Number.isFinite(stock) && stock >= 0;

  if (!valid) {
    return res.status(400).json({
      message: "All fields are required; price must be a positive number and stock cannot be negative"
    });
  }

  const alreadyExists = items.some((item) => item.id === id);

  if (alreadyExists) {
    return res.status(409).json({ message: "Item ID already exists" });
  }

  const newItem = { id, name: name.trim(), category: category.trim(), unit: unit.trim(), price, stock };
  items.push(newItem);

  return res.status(201).json({
    message: "Item added successfully",
    item: newItem
  });
});

// PUT: Update item details without changing its ID
app.put("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((currentItem) => currentItem.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  const { id: ignoredId, ...updates } = req.body ?? {};
  const allowedFields = ["name", "category", "unit", "price", "stock"];

  for (const field of Object.keys(updates)) {
    if (!allowedFields.includes(field)) {
      return res.status(400).json({ message: `Field '${field}' cannot be updated` });
    }
  }

  if ("name" in updates && (typeof updates.name !== "string" || !updates.name.trim())) {
    return res.status(400).json({ message: "Name must be a non-empty string" });
  }
  if ("category" in updates && (typeof updates.category !== "string" || !updates.category.trim())) {
    return res.status(400).json({ message: "Category must be a non-empty string" });
  }
  if ("unit" in updates && (typeof updates.unit !== "string" || !updates.unit.trim())) {
    return res.status(400).json({ message: "Unit must be a non-empty string" });
  }
  if ("price" in updates && (typeof updates.price !== "number" || !Number.isFinite(updates.price) || updates.price <= 0)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }
  if ("stock" in updates && (typeof updates.stock !== "number" || !Number.isFinite(updates.stock) || updates.stock < 0)) {
    return res.status(400).json({ message: "Stock cannot be negative" });
  }

  Object.assign(item, updates);
  return res.status(200).json({
    message: "Item updated successfully",
    item
  });
});

// DELETE: Delete an item
app.delete("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const itemIndex = items.findIndex((currentItem) => currentItem.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const [deletedItem] = items.splice(itemIndex, 1);
  return res.status(200).json({
    message: "Item deleted successfully",
    item: deletedItem
  });
});

// Q4: Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error-handling middleware (must be after routes)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON format" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
