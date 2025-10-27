"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const API_URL = "http://localhost:5000/api"

export default function Checkout() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    paymentMethod: "credit-card",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem("token")
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")

    if (!token) {
      alert("Please login first")
      navigate("/login")
      return
    }

    try {
      const orderData = {
        items: cart,
        totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + 10,
        shippingAddress: formData,
      }

      await axios.post(`${API_URL}/orders`, orderData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      localStorage.removeItem("cart")
      navigate("/order-confirmation")
    } catch (error) {
      alert("Error creating order: " + error.message)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-slate-900">Checkout</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8">
          <h2 className="text-xl font-bold mb-4 text-slate-900">Shipping Address</h2>

          <div className="space-y-4">
            <input
              type="text"
              name="street"
              placeholder="Street Address"
              value={formData.street}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              name="zipCode"
              placeholder="Zip Code"
              value={formData.zipCode}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <h2 className="text-xl font-bold mt-8 mb-4 text-slate-900">Payment Method</h2>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg"
          >
            <option value="credit-card">Credit Card</option>
            <option value="debit-card">Debit Card</option>
            <option value="paypal">PayPal</option>
          </select>

          <button
            type="submit"
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  )
}
