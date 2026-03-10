
import WsImage from "../../common/WsImage";
import { TypographyP } from '../../ui/typography';

interface UspsProps {
  image: string;
  alt?: string;
  text: string;
}

interface WhyChooseWsProps {
  usps: UspsProps[];
}

export default function WhyChooseWs({ usps }: WhyChooseWsProps) {
  return (
    <section className="w-full md:w-[45%] md:flex items-center min-h-full bg-white rounded-md shadow text-center md:p-3.5">
      <TypographyP className="font-redhatMedium tracking-wide text-secondarytext md:hidden py-4 text-lg leading-6">
        Why Choose Wooden Street?
      </TypographyP>

      <p className="md:hidden h-0.5 w-16 mx-auto rounded-full bg-secondary200" />

      <div className="flex mx-auto min-h-12 max-w-max py-5 px-2 md:px-0 md:py-0 w-full">
        {usps.map((item: UspsProps, index: number) => (
          <div
            key={index}
            className="flex-1 flex flex-col lg:flex-row items-center text-center gap-1 md:gap-[6px]"
          >
            <WsImage
              src={item?.image}
              alt={item?.alt ?? 'icon'}
              quality={100}
              width={45}
              height={45}
              lazy={true}
            />
            <p className="ml-0 md:ml-2 text-xs md:text-font13 tracking-wide text-center md:text-left text-secondarytext font-redhatRegular" dangerouslySetInnerHTML={{ __html: item.text }} />
          </div>
        ))}
      </div>

    </section>
  );
}
