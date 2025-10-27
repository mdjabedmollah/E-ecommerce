import { MongoClient } from "mongodb"

let cachedClient: MongoClient | null = null
let cachedDb: any = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017")
  await client.connect()
  const db = client.db("ecommerce")

  cachedClient = client
  cachedDb = db

  return { client, db }
}
