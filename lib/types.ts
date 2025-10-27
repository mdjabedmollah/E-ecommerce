export interface Product {
  _id?: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  createdAt?: Date
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export interface Order {
  _id?: string
  userId: string
  items: CartItem[]
  total: number
  status: "pending" | "completed" | "cancelled"
  createdAt?: Date
}

export interface User {
  _id?: string
  email: string
  password: string
  name: string
  role: "user" | "admin"
  createdAt?: Date
}
