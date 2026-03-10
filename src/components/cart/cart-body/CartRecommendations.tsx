"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart } from "lucide-react"
import Image from "next/image"
import formatCurrency from "@/utils/common"
import { useUnbxdRecommendations } from "@/hooks/useUnbxdRecommendations"

export default function CartRecommendations({ product_id }: any) {

  const { data, loading, error } = useUnbxdRecommendations({
    pageType: 'CART',
    id: [product_id],
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>data: {data}</p>;
  console.log("🚀 ~ CartRecommendations ~ data:", data)
  return (
    <div className="space-y-8">
      {data.map((widget: any) => (
        <div key={widget.widgetId} className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">{widget.widgetTitle}</h2>
            <Badge variant="secondary">{widget.products.length} items</Badge>
          </div>

          <div className="bg-white p-4 rounded-md shadow-md">
            {widget.products.map((product: any) => (
              <div
                key={product.product_id}
                className="flex items-center justify-between py-4 border-b last:border-b-0"
              >
                <div className="flex gap-4 items-start flex-1">
                  <div className="relative h-16 w-16 flex-shrink-0">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${product.image}`}
                      alt={product.name}
                      fill
                      className="object-cover rounded"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>

                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-lg font-semibold text-black">
                        {formatCurrency(product.price)}
                      </span>

                      {product.price && product.price > product.price && (
                        <>
                          <span className="line-through text-gray-500 text-sm">
                            {formatCurrency(product.special_price)}
                          </span>
                          <span className="text-green-600 text-sm font-semibold">
                            {[product.offper]}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button variant="outline"><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  )
}