import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import formatCurrency, { addCoordinatesToImagePath } from '@/utils/common';
import { trackAddToCartEvent } from '@/utils/webEngage';
import Link from 'next/link';

interface Product {
  product_id: string;
  url: string;
  image: string;
  name: string;
  bullet: string;
  price: number;
  special_price: number;
  offper: number;
  percent_with_main_product?: number; // add this optional
}
interface VerticalProductCardProps {
  item: Product;
  variant?: string;
  onCloseModal?: () => void; // <-- optional
}

const ProductCardVertical: React.FC<VerticalProductCardProps> = ({
  item,
  variant,
  onCloseModal,
}) => {
  // const productId = item.product_id?.toString();
  const { addToCart } = useAddToCart();
  const enhancedProduct = useEnhancedProduct(item);

  if (!item) return null;

  return (
    <Card
      className={`bg-transparent rounded-md border-0 w-full md:py-5 shadow-none pb-0 ${variant ? 'bg-white p-3 mb-3 shadow' : 'bg-transparent'
        }`}
    >
      <CardContent className="p-0 flex items-start justify-start gap-4">
        <div className="rounded-md w-[8rem]">
          {item?.image && (
            <WsImage
              src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${addCoordinatesToImagePath(
                item.image,
                750,
                650
              )}`}
              width={250}
              height={250}
              quality={75}
              alt={item.name}
              title={item.name}
              key={1}
              className="w-auto h-auto rounded-sm"
            />
          )}
        </div>

        <div className="flex flex-col flex-1">
          {/* <CardTitle className="font-pangrammedium font-medium text-base text-primaryBg leading-tight line-clamp-2">
            {item?.bullet}
          </CardTitle> */}

          <Link
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${item?.url}`}
            title={item?.name}
            className={`!mt-0 font-pangramregular ${variant
                ? 'text-secondarytext pb-1 text-font13 md:text-font14 text-ellipsis mb-0 leading-5'
                : 'text-secondary600'
              } tracking-wide line-clamp-2 mb-0.5`}
          >
            {item?.name}
          </Link>

          <div className="inline-block mt-1 align-top relative mb-1 md:mb-3">
            <strong className="text-font15 md:text-base text-secondarytext font-pangrammedium">
              {formatCurrency(item.special_price * 1)}
            </strong>
            {item?.price - item?.special_price > 0 && (
              <>
                <del className="text-sm text-secondary500 font-pangramregular mx-[5px]">
                  {formatCurrency(item.price * 1)}
                </del>
                <span className="inline-block text-successColor text-sm uppercase font-pangrammedium">
                  {(
                    ((item.price - (item.special_price - 0)) / item.price) *
                    100
                  ).toFixed(0)}
                  % OFF
                </span>
              </>
            )}
          </div>
          <button
            id="button-cart-buy-now"
            onClick={() => {
              addToCart(enhancedProduct, 1, true);
              trackAddToCartEvent(item, 1, 'cart Recommendations');
              if (typeof onCloseModal === 'function') {
                onCloseModal();
              }
            }}
            className="mt-1 md:mt-0 border max-w-28 border-primaryBg text-primaryBg text-font13 font-pangramregular rounded-full px-2 py-1 md:py-1.5 transition hover:text-primary700"
          >
            {'Add to Cart'}
          </button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCardVertical;
