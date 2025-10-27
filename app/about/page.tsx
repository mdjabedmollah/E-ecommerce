"use client"

import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">About EShop</h1>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              At EShop, we're committed to providing the best shopping experience with quality products, competitive
              prices, and exceptional customer service.
            </p>
          </Card>

          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ Wide selection of products</li>
              <li>✓ Competitive pricing</li>
              <li>✓ Fast and reliable shipping</li>
              <li>✓ 24/7 customer support</li>
              <li>✓ Secure payment options</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p className="text-muted-foreground">
              Email: support@eshop.com
              <br />
              Phone: 1-800-ESHOP-1
              <br />
              Address: 123 Commerce St, Business City, BC 12345
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
