import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import api from '@/services/api';
export const useRecentProducts = () => {
  const [recentProducts, setRecentProducts] = useState<any[]>([]);
  const { slug } = useParams();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('categoryAndProduct');
        const items = stored ? JSON.parse(stored) : [];
        if (Array.isArray(items)) {
          const reversedItems = items.reverse();
          const uniqueById = reversedItems.filter((item, index, self) =>
            index === self.findIndex((t) => t.product_id === item.product_id)
          );

          const recentData = uniqueById.filter((item) => !item?.url?.includes(slug));
          setRecentProducts(recentData);
        }
      } catch (err) {
        console.error('Failed to load recent products from localStorage:', err);
      }
    }
  }, []);

  return recentProducts;
};

export const trackRecentProduct = (product: any) => {
  if (typeof window === 'undefined') return;
  try {
    const storageKey = 'categoryAndProduct';
    const productId = product.product_id;
    const productData = {
      product_id: productId,
      url: product.url.replace(`${process.env.NEXT_PUBLIC_BASE_URL}/product/`, ''),
      brand: product.brand,
      image: product.image,
      hover_image: product.hover_image,
      date_added: product.date_added,
      quantity: product.quantity,
      sale_status: null,
      price: product.price,
      special_price: product.special_price,
      flat_off: product.flat_off,
      est_shipping: product.est_shipping,
      name: product.name,
      alt: product.alt,
      rating: product.rating,
      star: product.star,
      smilar_product_id: product.smilar_product_id ?? '',
      smilar_product_icon: product.smilar_product_icon ?? '',
    };

    const stored = localStorage.getItem(storageKey);
    let recentProducts: any[] = stored ? JSON.parse(stored) : [];

    // Remove duplicates
    recentProducts = recentProducts.filter(item => item.product_id !== productId);

    // Remove any product with category_id
    recentProducts = recentProducts.filter(item => !item.category_id);

    // Limit to 11 (we'll add 1 more below to make 12)
    if (recentProducts.length >= 12) {
      recentProducts = recentProducts.slice(recentProducts.length - 11);
    }

    recentProducts.push(productData);
    localStorage.setItem(storageKey, JSON.stringify(recentProducts));
  } catch (err) {
    console.error('Error tracking recent product:', err);
  }
};

export const trackRecentCategory = (category_id: number) => {
  if (typeof window === 'undefined') return;

  try {
    const storageKey = 'recommened_p1';
    const stored = localStorage.getItem(storageKey);

    let recentIds: number[] = stored
      ? stored.split(',').map(id => parseInt(id, 10)).filter(id => !isNaN(id))
      : [];

    recentIds = recentIds.filter(id => id !== category_id);

    recentIds.push(category_id);

    if (recentIds.length > 5) {
      recentIds = recentIds.slice(recentIds.length - 5);
    }

    localStorage.setItem(storageKey, recentIds.join(','));

  } catch (err: any) {
    console.error('Error tracking recent category:', err.message);
  }
};



export const useRecentCategory = () => {
  const [recentProducts, setRecentProducts] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const fetchRecommended = async () => {
        try {
          const stored = localStorage.getItem('recommened_p1');
          if (stored) {
            const response = await api.get(`/recommended?category_id=${stored}`);
            if (response?.data) {
              setRecentProducts(response.data);
            }
          }
        } catch (err: any) {
          console.error('Failed to load recommended products:', err.message);
        }
      };

      fetchRecommended();
    }
  }, []);

  return recentProducts;
};
