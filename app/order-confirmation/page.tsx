"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"
import type { Order } from "@/lib/types"

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const lastOrder = localStorage.getItem("lastOrder")
    if (lastOrder) {
      setOrder(JSON.parse(lastOrder))
    }
  }, [])

  const orderNumber = order?._id?.toString().slice(-8).toUpperCase() || "ORD-2025-001"

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <Card className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>

          <div className="bg-muted p-6 rounded-lg mb-8 text-left">
            <h2 className="font-bold mb-4">Order Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Order Number:</span>
                <span className="font-mono">#{orderNumber}</span>
              </div>
              {order && (
                <>
                  <div className="flex justify-between">
                    <span>Total Amount:</span>
                    <span className="font-semibold">${order.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Items:</span>
                    <span>{order.items.length}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <span>Estimated Delivery:</span>
                <span>5-7 business days</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="text-primary font-semibold">Processing</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
