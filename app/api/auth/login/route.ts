import { connectToDatabase } from "@/lib/db"
import { compare } from "bcryptjs"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return Response.json({ error: "Missing email or password" }, { status: 400 })
    }

    const { db } = await connectToDatabase()

    // Find user
    const user = await db.collection("users").findOne({ email })
    if (!user) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Compare password
    const isPasswordValid = await compare(password, user.password)
    if (!isPasswordValid) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || "user", // added role field
    }

    // Generate simple token (in production, use JWT)
    const token = Buffer.from(JSON.stringify(userData)).toString("base64")

    return Response.json({ user: userData, token })
  } catch (error) {
    console.error("Login error:", error)
    return Response.json({ error: "Failed to login" }, { status: 500 })
  }
}
