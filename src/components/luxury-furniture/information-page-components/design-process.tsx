// components/ProductCard.tsx
import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import { SectionDescription, SectionHeader } from '@/components/ui/typography';

// interface ProductCardProps {
//   title: string;
//   subtitle: string;
//   description: string;
//   price: { current: string; original: string };
//   image: { src: string; alt: string };
// }

export default function DesignProcess({
  product
}: any) {
  return (
    <div className="mx-auto my-12 flex flex-col md:flex-row justify-center items-center rounded-lg gap-6 md:gap-12 overflow-visible">
      <div className="relative overflow-visible ">
        <WsImage
          src={product?.process?.image}
          alt="banner"
          width={682}
          height={557}
          className="overflow-visible rounded-lg grayscale"
        />
      </div>

      <Card className="md:w-1/2 w-fit max-w-[34rem] bg-transparent border-none rounded-lg rounded-r-none shadow-none">
        <CardContent className="p-0 flex flex-col justify-center">
          <SectionHeader className="text-center leading-5 font-redhatRegular uppercase">
            Design process
          </SectionHeader>
          <SectionDescription className="text-center text-font18 font-redhatRegular text-secondary600 tracking-wider mt-1">
            {product?.process?.subtitle}
          </SectionDescription>

          <p className="w-16 md:w-36 mt-3 md:mt-6 mx-auto md:mx-left border rounded-full text-gray-400" />

          <SectionDescription className="mt-5 md:mt-10 mx-4 md:mx-0 text-center text-sm md:text-base tracking-wider">
            {product?.process?.desc}
          </SectionDescription>
        </CardContent>
      </Card>
    </div>
  );
}
