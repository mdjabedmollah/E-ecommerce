import { connectToDatabase } from "@/lib/db"
import { hash } from "bcryptjs"

async function createAdmin() {
  try {
    const { db } = await connectToDatabase()

    // Check if admin already exists
    const existingAdmin = await db.collection("users").findOne({ role: "admin" })
    if (existingAdmin) {
      console.log("Admin user already exists:", existingAdmin.email)
      return
    }

    // Create admin user
    const hashedPassword = await hash("admin123", 10)
    const result = await db.collection("users").insertOne({
      name: "Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
      createdAt: new Date(),
    })

    console.log("Admin user created successfully!")
    console.log("Email: admin@example.com")
    console.log("Password: admin123")
    console.log("ID:", result.insertedId)
  } catch (error) {
    console.error("Failed to create admin:", error)
  }
}

createAdmin()
