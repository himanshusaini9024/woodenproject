import ProductCard from '@/components/category/category-products/product';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { apiService } from '@/services/ApiService';
import React, { useEffect, useRef, useState } from 'react';

interface SimilarProductsProps {
  productIds: string;
}

const SimilarProductsModal: React.FC<SimilarProductsProps> = ({
  productIds,
}) => {
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);
  const apiCalledRef = useRef(false);

  const fetchSimilarProducts = async () => {
    const result = await apiService.post<any>('product/getSimilarProducts', {
      productIds,
    });

    setSimilarProducts(result.data);

    setLoading(false);
  };

  useEffect(() => {
    if (productIds && !apiCalledRef.current) {
      apiCalledRef.current = true;
      fetchSimilarProducts();
    }
  }, [productIds]);

  return (
    <div>
      <>
        {loading ? (
          <div className="min-h-[320px] md:min-h-[380px]">
            <div className="Wsloader">
              <div className="loader"></div>
            </div>
          </div>
        ) : (
          <>
            {similarProducts && (
              <Carousel opts={{ dragFree: false }}>
                <CarouselContent className="ml-1 mr-4">
                  {similarProducts.map((product, index) => (
                    <CarouselItem
                      key={index}
                      className="basis-[calc(70%-12px)] pl-2"
                    >
                      <ProductCard product={product} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            )}
          </>
        )}
      </>
    </div>
  );
};

export default SimilarProductsModal;
