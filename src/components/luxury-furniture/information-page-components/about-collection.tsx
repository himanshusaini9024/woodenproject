// components/ProductCard.tsx
import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import { SectionDescription, SectionHeader } from '@/components/ui/typography';
import { useMediaQuery } from "@react-hook/media-query";

// interface ProductCardProps {
//   title: string;
//   subtitle: string;
//   description: string;
//   price: { current: string; original: string };
//   image: { src: string; alt: string };
// }

export default function AboutCollection({
  product
}: any) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <div className="mx-auto my-12 md:px-12 w-fit flex flex-col md:flex-row justify-center items-center rounded-3xl md:rounded-lg gap-12 overflow-visible bg-golden-gradient-mobile md:bg-golden-gradient">
      <Card className="md:w-1/2 max-w-[34rem] bg-transparent border-none rounded-lg rounded-r-none shadow-none">
        <CardContent className="px-8 py-6 md:p-0 flex flex-col justify-center">
          <SectionHeader className="leading-5 font-redhatRegular uppercase text-center">
            About the Collection
          </SectionHeader>
          <SectionDescription className="text-center text-xs leading-5 md:text-font18 font-redhatRegular text-secondary600 tracking-wider mt-1">
            {product?.about?.subtitle}
          </SectionDescription>
          <p className="w-16 md:w-36 mx-auto my-3 md:mt-6 border rounded-full border-secondary400 md:border-secondary200" />

          {isMobile &&
            <div className="relative overflow-visible">
              <WsImage
                src={product?.about?.image}
                alt='banner'
                width={586}
                height={586}
                className="overflow-visible rounded-lg"
              />
            </div>
          }

          <SectionDescription className="mt-5 md:mt-10 text-sm md:text-base text-center tracking-wider">
            {product?.about?.desc}
          </SectionDescription>
        </CardContent>
      </Card>

      {!isMobile &&
        <div className="relative overflow-visible">
          <WsImage
            src={product?.about?.image}
            alt='banner'
            width={586}
            height={586}
            className="overflow-visible rounded-lg"
          />
        </div>
      }
    </div>
  );
}
