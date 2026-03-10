import formatCurrency, {
  addCoordinatesToImagePath,
  decodeHTMLEntities,
  getDaysSinceAdded,
  replaceImages,
} from '@/utils/common';

export interface Product {
  product_id: string;
  url: string;
  image: string;
  hover_image: string;
  name: string;
  alt?: string;
  product_alt: string;
  brand: string;
  brandUrl: string;
  price: number;
  special_price: number;
  flat_off: number;
  quantity: number;
  est_shipping?: number;
  date_added: string;
  sale_status?: number;
  smilar_product_id?: string;
  smilar_product_icon?: string;
  rating: number;
  star: number;
  badge?: {
    label?: string;
    variant?: string;
  };
  formattedSellPrice?: string;
  formattedOriginalPrice?: string;
  perOff?: number;
  shippingLabel?: string | null;
  imageArray: string[];
  smilarProductArray: string[];
  h3_tag: boolean;
}

export function useEnhancedProduct(product: Product) {
  const perOff = getProductOff(product);
  const badge = getProductBadge(product);
  const subTitle = getMattressDimension(product?.name);
  const isExternalImage = product?.image?.includes(
    `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/`
  );

  let discountPriceFlat: number = product?.special_price - product?.flat_off;
  const twoper: number = parseInt(
    process.env.NEXT_PUBLIC_BRAND_DISCOUNT || '0'
  );
  if (discountPriceFlat > 20000 && twoper != 0) {
    discountPriceFlat = discountPriceFlat - (discountPriceFlat * twoper) / 100;
  }

  const enhanced = {
    ...product,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/product/${product?.url}`,
    image: isExternalImage
      ? product.image.trim()
      : `cache/${addCoordinatesToImagePath(replaceImages(product?.image), 750, 650)}`,
    hover_image:
      product?.hover_image?.trim() &&
      `cache/${addCoordinatesToImagePath(replaceImages(product?.hover_image), 750, 650)}`,
    badge: badge,
    perOff: perOff,
    shippingLabel: (() => {
      if (product?.quantity >= 9) return 'Ships in 2 Days';
      if (product?.quantity > 7 && product?.quantity < 9)
        return 'Ships in 7 Days';
      return null;
    })(),
    brandUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/brands/${product?.brand?.toLowerCase().replaceAll(' ', '-')}`,
    brand: `By ${product?.brand}`,
    altText: product?.product_alt || product?.alt || product?.name,
    name: decodeHTMLEntities(product?.name),
    subTitle: subTitle,
    formattedDiscountPrice: discountPriceFlat,
    formattedSellPrice: formatCurrency(product?.special_price),
    formattedOriginalPrice: formatCurrency(product?.price),
    smilarProductArray: product?.smilar_product_id?.split(','),
    imageArray: product?.smilar_product_icon
      ?.split(',')
      ?.filter(
        (item: string, i: number, self: any) =>
          self.indexOf(item) === i && /\.(jpg|jpeg|png)$/i.test(item)
      ),
  };

  return enhanced;
}
export function getProductBadge(
  product: any
): { label: string; variant: string } | null {
  const isNew =
    getDaysSinceAdded(product.date_added) < 60 || product.sale_status === 4;

  const status = isNew && !product.sale_status ? 4 : product.sale_status;

  // const rawTags: { [key: number]: { label: string; variant: string } } = {
  //   1: { label: 'Best Seller', variant: 'bg-primaryBg' },
  //   2: { label: 'Hot Deal', variant: 'bg-primaryBg' },
  //   3: { label: 'Limited Time Deal', variant: 'bg-red-500' },
  //   4: { label: 'New', variant: 'bg-green-500' },
  //   5: { label: 'Weekend Deal', variant: 'bg-red-500' },
  //   6: { label: 'Weekend Discount', variant: 'bg-red-500' },
  //   7: { label: 'Special Offer', variant: 'bg-primaryBg' },
  // };

  const rawTags: { [key: number]: { label: string; variant: string } } = {
    1: { label: 'Best Seller', variant: 'bg-primaryBg ' },
    2: { label: 'Hot Deal', variant: 'bg-orange-500 text-white' }, // Warm orange
    3: { label: 'Limited Time Deal', variant: 'bg-red-600 text-white' }, // Urgent red
    4: { label: 'New', variant: 'bg-green-600 text-white' }, // Fresh green
    // 5: { label: 'Weekend Drop', variant: 'bg-[#4CC59B] text-white' }, // Festive pink
    6: { label: 'Weekend Discount', variant: 'bg-[#4CC59B]  text-white' }, // Vibrant purple
    7: { label: 'Special Offer', variant: 'bg-blue-600 text-white' }, // Trustworthy blue
  };
  return rawTags[status] || null;
}

export function getProductOff(product: any): number {
  return parseInt(
    (((product.price - product.special_price) / product.price) * 100).toFixed(0)
  );
}

export const getMattressDimension = (name: string) => {
  if (
    typeof name !== 'string' ||
    !name.toLowerCase().includes('mattress') ||
    name.toLowerCase().includes('finish')
  ) {
    return null;
  }

  const partAfterBracket = name.split('(')[1];
  if (!partAfterBracket) return null;

  const cleaned = partAfterBracket
    .replace(')', '')
    .replace('Single,', '')
    .replace('Single Size,', '')
    .replace('King Size,', '')
    .replace('Queen,', '')
    .replace('Queen Size,', '')
    .trim();

  return `${cleaned} inch`;
};
