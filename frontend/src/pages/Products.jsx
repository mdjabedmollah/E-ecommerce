"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "../components/ProductCard"

const API_URL = "http://localhost:5000/api"

export default function Products() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = category ? `${API_URL}/products?category=${category}` : `${API_URL}/products`
        const response = await axios.get(url)
        setProducts(response.data)
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [category])

  const categories = ["Electronics", "Clothing", "Books", "Home", "Sports"]

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-slate-900">Products</h1>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              category === "" ? "bg-blue-600 text-white" : "bg-white text-slate-900 border border-slate-300"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                category === cat ? "bg-blue-600 text-white" : "bg-white text-slate-900 border border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
