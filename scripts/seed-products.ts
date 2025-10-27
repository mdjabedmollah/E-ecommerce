import { connectToDatabase } from "../lib/db"

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    image: "/wireless-headphones.png",
    category: "Electronics",
    stock: 50,
  },
  {
    name: "Smart Watch",
    description: "Feature-rich smartwatch with health tracking",
    price: 199.99,
    image: "/modern-smartwatch.png",
    category: "Electronics",
    stock: 30,
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand",
    price: 49.99,
    image: "/laptop-stand.png",
    category: "Accessories",
    stock: 100,
  },
  {
    name: "USB-C Cable",
    description: "Durable USB-C charging cable",
    price: 19.99,
    image: "/usb-cable.png",
    category: "Accessories",
    stock: 200,
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard for gaming and typing",
    price: 129.99,
    image: "/mechanical-keyboard.png",
    category: "Electronics",
    stock: 40,
  },
  {
    name: "Mouse Pad",
    description: "Large extended mouse pad with non-slip base",
    price: 29.99,
    image: "/simple-mouse-pad.png",
    category: "Accessories",
    stock: 150,
  },
]

async function seedProducts() {
  try {
    const { db } = await connectToDatabase()

    // Clear existing products
    await db.collection("products").deleteMany({})

    // Insert sample products
    const result = await db.collection("products").insertMany(sampleProducts)

    console.log(`Successfully seeded ${result.insertedIds.length} products`)
  } catch (error) {
    console.error("Failed to seed products:", error)
  }
}

seedProducts()
