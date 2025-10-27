import express from "express"
import Order from "../models/Order.js"
import { authMiddleware } from "../middleware/auth.js"

const router = express.Router()

// Create order
router.post("/", authMiddleware, async (req, res) => {
  const order = new Order({
    userId: req.userId,
    ...req.body,
  })
  try {
    const newOrder = await order.save()
    res.status(201).json(newOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Get user orders
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get order by ID
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: "Order not found" })
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
