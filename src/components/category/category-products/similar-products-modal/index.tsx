import React, { useEffect, useRef, useState } from 'react';
import { apiService } from '@/services/ApiService';
import Product from '../product';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface SimilarProductsProps {
  smilar_product_id: any;
}

const SimilarProductsModal: React.FC<SimilarProductsProps> = ({ smilar_product_id }) => {
  const [products, setProducts] = useState([]);
  const [fadeIn, setFadeIn] = useState(false);
  const apiCalledRef = useRef(false);
  const [loading, setLoading] = useState(true);

  const fetchSimilarProducts = async () => {
    try {
      const result = await apiService.post<any>('product/getSimilarProducts', {
        productIds: smilar_product_id,
      });
      setProducts(result.data || []);
      setTimeout(() => setFadeIn(true), 100);
    } catch (error) {
      console.error('Error fetching similar products:', error);
      setProducts([]);
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  useEffect(() => {
    if (smilar_product_id && !apiCalledRef.current) {
      apiCalledRef.current = true;
      fetchSimilarProducts();
    }
  }, [smilar_product_id]);

  return (
    <div className='min-h-[320px] md:min-h-[380px] relative'>
      <div
        className={`Wsloader flex items-center justify-center min-h-[320px] md:min-h-[380px] transition-opacity duration-500 ${loading ? 'opacity-100' : 'opacity-0 pointer-events-none absolute'
          }`}
      >
        <div className='loader'></div>
      </div>
      {/* Product Cards */}
      {products.length > 0 && (
        <div
          className={`transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {products.map((product, index) => (
                <CarouselItem
                  key={index}
                  className={`pl-2 md:pl-4 basis-[62.5%] sm:basis-1/2 md:basis-[40%] lg:basis-1/3`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} `}>
                    <Product product={product} target="_blank" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {products.length > 3 &&
              <>
                <CarouselPrevious round className="hidden md:flex -left-4 lg:-left-6" />
                <CarouselNext round className="hidden md:flex -right-4 lg:-right-6" />
              </>}
          </Carousel>
        </div>
      )
      }

      {/* Empty State */}
      {
        products.length === 0 && (
          <div
            className={`flex items-center justify-center min-h-[320px] md:min-h-[380px] transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <p className="text-gray-500 text-center">No similar products found</p>
          </div>
        )
      }
    </div >
  );
};

export default SimilarProductsModal;
