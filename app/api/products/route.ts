import { connectToDatabase } from "@/lib/db"

export async function GET() {
  try {
    const { db } = await connectToDatabase()
    const products = await db.collection("products").find({}).toArray()
    return Response.json(products)
  } catch (error) {
    return Response.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const body = await request.json()

    const result = await db.collection("products").insertOne({
      ...body,
      createdAt: new Date(),
    })

    return Response.json({ _id: result.insertedId, ...body }, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create product" }, { status: 500 })
  }
}
