"use client"

import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-muted overflow-hidden">
        <img
          src={product.image || "/placeholder.svg?height=300&width=300&query=product"}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>
      <div className="p-4">
        <Link href={`/products/${product._id}`}>
          <h3 className="font-semibold text-lg hover:text-primary transition line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{product.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <Button size="sm" onClick={() => onAddToCart(product)} disabled={product.stock === 0}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        {product.stock === 0 && <p className="text-xs text-destructive mt-2">Out of stock</p>}
      </div>
    </Card>
  )
}
