import { Link } from "react-router-dom"

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-semibold text-lg text-slate-900">{product.name}</h3>
          <p className="text-slate-600 text-sm mb-2">{product.category}</p>
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-blue-600">${product.price}</span>
            <span className="text-yellow-500">★ {product.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
