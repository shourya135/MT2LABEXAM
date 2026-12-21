// Run these commands in mongosh, not with `node grocery.mongodb.js`.

// Database setup
use groceryDB

db.items.insertMany([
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
    stock: 0
  },
  {
    id: 3,
    name: "Butter",
    category: "Dairy",
    unit: "100 g",
    price: 56,
    stock: 30
  },
  {
    id: 4,
    name: "Milk",
    category: "Dairy",
    unit: "1 litre",
    price: 62,
    stock: 25
  },
  {
    id: 5,
    name: "Wheat Flour",
    category: "Grains",
    unit: "5 kg",
    price: 240,
    stock: 0
  },
  {
    id: 6,
    name: "Sugar",
    category: "Staples",
    unit: "1 kg",
    price: 48,
    stock: 35
  }
]);

// Q5: Insert Paneer and display all Dairy items
db.items.insertOne({
  id: 7,
  name: "Paneer",
  category: "Dairy",
  unit: "200 g",
  price: 85,
  stock: 20
});

db.items.find({ category: "Dairy" });

// Q6: Show name and price for items priced from 50 to 130 inclusive
db.items.find(
  { price: { $gte: 50, $lte: 130 } },
  { _id: 0, name: 1, price: 1 }
);

// Q7: Grains and Staples with stock at least 1, sorted by price ascending
db.items.find({
  category: { $in: ["Grains", "Staples"] },
  stock: { $gte: 1 }
}).sort({ price: 1 });

// Q8: Increase every Dairy price by 3
db.items.updateMany(
  { category: "Dairy" },
  { $inc: { price: 3 } }
);

// Add the "fresh" tag to item id 4 without duplicate tags
db.items.updateOne(
  { id: 4 },
  { $addToSet: { tags: "fresh" } }
);

// Q9: Perform the end-of-day operations in the specified order
db.items.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Tea",
        category: "Beverages",
        unit: "500 g",
        price: 180,
        stock: 40
      }
    }
  },
  {
    updateOne: {
      filter: { id: 1 },
      update: { $inc: { stock: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 50 },
      update: { $set: { id: 50, price: 99 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { stock: 0 }
    }
  }
]);
