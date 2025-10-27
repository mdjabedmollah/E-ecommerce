import { connectToDatabase } from "@/lib/db"
import { hash } from "bcryptjs"

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({ email })
    if (existingUser) {
      return Response.json({ error: "Email already in use" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await hash(password, 10)

    // Create user
    const result = await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      role: "user", // added default role for new users
      createdAt: new Date(),
    })

    const user = {
      _id: result.insertedId,
      name,
      email,
      role: "user",
    }

    // Generate simple token (in production, use JWT)
    const token = Buffer.from(JSON.stringify(user)).toString("base64")

    return Response.json({ user, token }, { status: 201 })
  } catch (error) {
    console.error("Signup error:", error)
    return Response.json({ error: "Failed to create account" }, { status: 500 })
  }
}
