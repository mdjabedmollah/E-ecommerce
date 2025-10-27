import express from "express"
import User from "../models/User.js"
import { authMiddleware } from "../middleware/auth.js"

const router = express.Router()

// Get user profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password")
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update user profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.userId, req.body, { new: true }).select("-password")
    res.json(user)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
