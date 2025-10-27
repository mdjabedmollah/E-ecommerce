import { connectToDatabase } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    const { db } = await connectToDatabase()
    const query = userId ? { userId } : {}
    const orders = await db.collection("orders").find(query).toArray()

    return Response.json(orders)
  } catch (error) {
    return Response.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const body = await request.json()

    const result = await db.collection("orders").insertOne({
      ...body,
      status: "pending",
      createdAt: new Date(),
    })

    return Response.json({ _id: result.insertedId, ...body }, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create order" }, { status: 500 })
  }
}
