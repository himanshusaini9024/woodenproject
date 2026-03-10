interface NitroItem {
  product_id: string | number;
  name: string;
  special_price?: number;
  price: number;
  image: string;
  url: string;
  quantity?: number;
  comboId?: string | number;
  availability?: string;
  isBundle?: boolean;
  isSample?: boolean;
  brand?: string;
  mrp?: number;
  listDiscount?: number;
  currency?: string;
  storeId?: string;
  source?: string;
  brandId?: string;
  perOff?: number;
  category_id?: string;
  imageArray?: string;
}

// export const trackNitroUser = (user: {}) => {
//   try {
//     window.nitro.identify(
//       '<visitor_email>',
//       '<visitor_phone>',
//       '<visitor_name>'
//     );
//   } catch (error) {
//     console.error(error);
//   }
// };

export const trackNitroEvent = (
  eventName: string,
  eventVal: Record<string, any> = {}
) => {
  return '';
  const orgToken = '9a1711f9-9c89-4904-980d-d9373ca6d9a4';
  if (typeof window !== 'undefined' && window.nitro?.track) {
    try {
      const sanitized: Record<string, any> = {};
      // Sanitize values (skip long strings)
      for (const key in eventVal) {
        const value = eventVal[key];
        if (typeof value === 'string' && value.length > 1000) continue;
        sanitized[key] = value;
      }

      // Spread sanitized eventVal keys directly into eventData
      const eventData = {
        org_token: orgToken,
        eventName,
        u: window.location.href,
        lang: 'en',
        timestamp: new Date().toISOString(),
        eventVal: eventVal,
        ...sanitized, // ✅ Spread eventVal keys here
      };
      console.log('eventData inside', eventData);

      window.nitro.track(eventName, eventData); // Tracking the event
    } catch (err) {
      console.warn(`[Nitro] Failed to track event "${eventName}":`, err);
    }
  } else {
    console.warn('[Nitro] SDK not loaded');
  }
};

export const trackAddToCartEventNitro = (item: NitroItem, quantity: number) => {
  return '';
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  const rawUrl = item?.url || '';

  // Find the last "/product/" in the URL and get everything after it
  const lastProductIndex = rawUrl.lastIndexOf('/product/');
  let productPath = '';

  if (lastProductIndex !== -1) {
    productPath = rawUrl.substring(lastProductIndex + '/product/'.length);
  }

  const utl = `${baseUrl}/product/${productPath}`;

  const imageBaseUrl = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
  const lineItem = {
    quantity: Number(quantity ?? 1),
    title: item.name,
    line_price: Number(item.special_price ?? item.price).toFixed(2),
    id: item.product_id,
    product_id: item.product_id,
    image_url: imageBaseUrl ? `${imageBaseUrl}${item.image}` : item.image,
    Availability: 'true',
    image: [item.imageArray ?? item.image], // Image -> image
    Brand: item.brand ?? '',
    MRP: Number(item.price ?? 0),
    isBundle: item.isBundle ?? false,
    isSample: item.isSample ?? false,
    'List Price': Number(item.special_price ?? item.price),
    Currency: 'INR',
    store_id: item.storeId ?? '',
    source: item.source ?? '',
    'Page URL': window.location.href,
    // 'Brand ID': item.brandId ?? '',
    'Product Url': utl,
    'List Discount': item.perOff ?? 0,
    'L2 Category ID':
      item.category_id != null ? item.category_id.toString() : '',
    'Product Image': imageBaseUrl ? `${imageBaseUrl}${item.image}` : item.image,
  };
  const eventData = {
    line_items: [lineItem],
    cart_value: Number(item.special_price ?? item.price) * (quantity ?? 1),
    recent_product_image: imageBaseUrl
      ? `${imageBaseUrl}${item.image}`
      : item.image,

    init_cart: false,
    empty_cart: false,
    items_added: [lineItem],
    items_removed: [],
  };
  trackNitroEvent('addtocart', eventData);
};
