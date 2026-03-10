import { getCookie } from 'cookies-next';

export const trackWebengageUser = (user: {
  id: string;
  email?: string;
  firstname?: string;
  lastname?: string;
  birthdate?: string;
  phone?: string;
  Pincode?: string;
  gender?: string;
  totalOrderValue?: number;
  totalNoOrders?: number;
}) => {
  if (typeof window !== 'undefined' && window.webengage?.user) {
    try {
      const loginUserid = `+91${user.id.replace(/^\+91/, '')}`;

      window.webengage.user.login(loginUserid); // Login with unique ID

      if (user.email) {
        window.webengage.user.setAttribute('we_email', user.email);
      }

      if (user.firstname) {
        window.webengage.user.setAttribute('we_first_name', user.firstname);
      }

      if (user.lastname) {
        window.webengage.user.setAttribute('we_last_name', user.lastname);
      }

      if (user.birthdate) {
        window.webengage.user.setAttribute('we_birthdate', user.birthdate);
      }

      if (user.phone) {
        const phoneNumber = `+91${user.phone.replace(/^\+91/, '')}`;
        window.webengage.user.setAttribute('we_phone', phoneNumber);
      }

      if (user.gender) {
        window.webengage.user.setAttribute('we_gender', user.gender);
      }

      if (user.Pincode !== undefined) {
        window.webengage.user.setAttribute('Pincode', user.Pincode);
      }

      if (user.totalOrderValue !== undefined) {
        window.webengage.user.setAttribute(
          'we_total_order_value',
          user.totalOrderValue
        );
      }

      if (user.totalNoOrders !== undefined) {
        window.webengage.user.setAttribute(
          'we_total_no_orders',
          user.totalNoOrders
        );
      }
      window.webengage.user.setAttribute('whatsapp_opt_in', true);
    } catch (err) {
      console.warn('WebEngage tracking failed:', err);
    }
  } else {
    console.warn('WebEngage SDK is not loaded or blocked.');
  }
};

type EventAttributes = Record<
  string,
  string | number | boolean | Date | string[] | object
>;

export const trackEvent = (
  eventName: string,
  attributes: EventAttributes = {}
) => {
  if (typeof window !== 'undefined' && window.webengage?.track) {
    try {
      const city = attributes.city ?? getCookie('city');
      // Attribute name validation
      const sanitized: EventAttributes = {};
      for (const key in attributes) {
        if (key.startsWith('we_') || key.length > 50) continue;
        const value = attributes[key];
        if (typeof value === 'string' && value.length > 1000) continue;
        sanitized[key] = value;
      }
      if (!sanitized.city && city) {
        sanitized.city = city;
      }

      window.webengage.track(eventName, sanitized);
    } catch (err) {
      console.warn(`[WebEngage] Failed to track event "${eventName}":`, err);
    }
  } else {
    console.warn('[WebEngage] SDK not loaded');
  }
};

// utils/webengage.ts

interface WebEngageItem {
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

export const trackAddToCartEvent = (
  item: WebEngageItem,
  quantity: number,
  ename?: string
) => {
  try {
    if (
      typeof window !== 'undefined' &&
      window.webengage &&
      typeof window.webengage.track === 'function'
    ) {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
      const rawUrl = item?.url || '';

      // Find the last "/product/" in the URL and get everything after it
      const lastProductIndex = rawUrl.lastIndexOf('/product/');
      let productPath = '';

      if (lastProductIndex !== -1) {
        productPath = rawUrl.substring(lastProductIndex + '/product/'.length);
      }
      const eventName = ename || 'Added To Cart';

      const utl = `${baseUrl}/product/${productPath}`;

      const imageBaseUrl =
        process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
      window.webengage.track(eventName, {
        'Product ID': item.product_id,
        'Product Name': item.name,
        Availability: 'true',
        Image: [item.imageArray ?? item.image],
        Quantity: Number(quantity ?? 1),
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
        'Product Image': imageBaseUrl
          ? `${imageBaseUrl}${item.image}`
          : item.image,
      });
    }
  } catch (err) {
    console.warn('WebEngage tracking failed:', err);
  }
};

export const istDate = () => {
  return new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};
