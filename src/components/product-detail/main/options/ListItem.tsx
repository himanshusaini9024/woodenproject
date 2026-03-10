import WsImage from '@/components/common/WsImage';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import formatCurrency from '@/utils/common';
import Link from 'next/link';
import he from 'he';
interface ProductOptionListItemProps {
  product: any;
  productDetail: {
    icon?: string;
    name: string;
    special_price?: number;
    url: string;
  };
  productId: number;
  isIcon: boolean;
  level: number;
  productImage: string;
  isLevel4?: boolean;
}

const ListItem: React.FC<ProductOptionListItemProps> = ({
  product,
  productDetail,
  productId,
  isIcon,
  level,
  productImage,
  isLevel4,
}) => {
  const checkActive = (item: any) =>
    item == productId
      ? 'border md:border border-primaryActive'
      : 'border border-secondary200';

  const title = level === 1 ? product.finish : level === 2 ? product.size : product.option_value;
  const isIconUi = isIcon && !isLevel4;
  return (
    <Card className={`shadow-none select-none rounded-[3px] h-full pb-2 w-32 ${checkActive(product.product_id)} ${isIconUi ? '' : 'p-0 min-w-fit'}`}>
      <Link scroll={false} href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${productDetail.url}`} className="block text-center">
        {isIconUi && (
          <CardContent className="w-full h-full p-0 pb-2">
            <WsImage
              key={productId}
              src={productDetail.icon || productImage}
              width={125}
              height={100}
              alt={`Alt ${productDetail.name}`}
              title={`Title ${productDetail.name}`}
              className="w-full h-full mx-auto p-1"
            />
          </CardContent>
        )}
        <CardHeader className="p-0 space-y-0 text-secondarytext text-xs md:text-sm leading-5 block">
          <CardTitle
            className={`leading-5 rounded-t-[3px] capitalize font-pangrammedium text-font12 md:text-font13 !tracking-wide font-normal
              ${isIconUi ? '' : 'bg-lightgrayColor leading-5 truncate p-1'} 
              ${productId == product?.product_id && !isIconUi ? 'bg-[#fff2ec]' : ''} 
            `}
          >
            {level === 1 && isLevel4 ?
              <div className="flex justify-start items-center gap-1">
                <WsHttpsImage
                  key={productId}
                  src={`${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}/images/wood-type/${title.toLowerCase().replace(/\s+/g, '-')}.jpg`}
                  width={125}
                  height={60}
                  alt={`Alt ${productDetail.name}`}
                  title={`Title ${productDetail.name}`}
                  className=" mx-auto p-1 rounded-full w-7 h-7 !m-0"
                />
                {he.decode(title)}
              </div> : he.decode(title)
            }
          </CardTitle>
          <CardDescription
            className={`!text-font12 md:text-font13 !mt-[2px] block font-pangramregular
              ${isIconUi ? ' text-secondary700' : 'border-t border-[#e5e5e5] p-1 !mt-0'}
            `}
          >
            {formatCurrency(productDetail?.special_price)}
          </CardDescription>
        </CardHeader>
      </Link>
    </Card>
  );
};

export default ListItem;
