import WsImage from '@/components/common/WsImage';
import CustomLink from '@/components/CustomLink';
import { Card, CardContent } from '@/components/ui/card';
import { SectionDescription, SectionHeader } from '@/components/ui/typography';
import { cn } from '@/lib/utils';
import { useMediaQuery } from '@react-hook/media-query';
import { useState } from 'react';

interface ProductCardProps {
  title: string;
  subtitle: string;
  description: string;
  price: { current: string; original: string };
  image: { src: string; alt: string };
  url: string;
  side?: 'left' | 'right';
}

export default function ProductCard({
  title,
  subtitle,
  description,
  price,
  image,
  url,
  side = 'left',
}: ProductCardProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div className="mt-32 max-h-[31rem] md:mt-0 flex flex-col md:flex-row justify-center items-center overflow-visible bg-golden-gradient-mobile md:bg-none">
      <Card
        className={cn(
          'md:w-1/2 -translate-y-28 md:translate-y-0 md:min-h-[34rem] max-w-[586px] px-3 py-6 md:py-14 md:px-16 border-none bg-transparent md:bg-golden-gradient shadow-none',
          side === 'right'
            ? 'order-2 rounded-lg rounded-l-none md:bg-none'
            : 'rounded-lg rounded-r-none',
          isMobile && 'order-2 rounded-xl'
        )}
      >
        <CardContent className="p-0 flex flex-col justify-center">
          <SectionHeader className="md:leading-9 text-center md:text-left uppercase">
            {title}
          </SectionHeader>
          <SectionDescription className="text-font15 leading-6 font-redhatRegular text-secondary600 tracking-wide text-center md:text-left md:mt-1">
            {subtitle}
          </SectionDescription>

          <p className="hidden md:block w-16 md:w-24 my-3 border rounded-full border-secondary400 md:border-secondary200" />


          {!isMobile ? (
            <SectionDescription
              dangerouslySetInnerHTML={{ __html: description }}
              className="mt-3 racking-wider text-base"
            />
          ) : (
            <ExpandableDescription description={description} />
          )}

          <div className="mx-auto md:ml-0 mt-6 md:mt-16 flex items-center space-x-3">
            <span className="text-font21 md:text-font26 leading-6 font-redhatMedium text-darkColor">
              {price.current}
            </span>
            <span className="text-font17 md:text-font19 line-through tracking-wide font-redhatRegular text-secondarytext">
              {price.original}
            </span>
          </div>

          <CustomLink
            href={url}
            className="px-12 md:px-10 py-2 mx-auto md:ml-0 mt-4 md:mt-6 border border-primaryBg text-primaryBg w-fit rounded-full font-redhatMedium"
          >
            Buy Now
          </CustomLink>
        </CardContent>
      </Card>

      <div className={cn('relative', isMobile && 'p-4 -translate-y-28')}>
        <WsImage
          src={image.src}
          alt={image.alt}
          width={665}
          height={665}
          className={cn("overflow-hidden rounded-lg", isMobile && ' overflow-hidden rounded-xl')}
        />
      </div>
    </div>
  );
}

interface ExpandableDescriptionProps {
  description: string;
  maxLength?: number;
}

const ExpandableDescription = ({
  description,
  maxLength = 200,
}: ExpandableDescriptionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  if (description.length <= maxLength) {
    return (
      <SectionDescription className="mt-5 tracking-wider text-xs leading-5 font-redhatRegular text-center">
        {description}
      </SectionDescription>
    );
  }

  return (
    <p className="mt-5 text-xs leading-5 font-redhatRegular tracking-wider text-center">
      {isExpanded ? description : `${description.substring(0, maxLength)}... `}
      <button
        onClick={toggleExpand}
        className="text-secondarytext underline focus:outline-none"
      >
        {isExpanded ? 'Read Less' : 'Read More'}
      </button>
    </p>
  );
};
