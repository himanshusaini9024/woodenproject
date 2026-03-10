import { SectionHeader } from '../ui/typography';
import CustomLink from '../CustomLink';
import he from 'he';
import { convertDate } from '@/utils/common';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
// data/navLinks.ts
export const navLinks = [
  { id: 1, label: 'All', href: '/webstory' },
  { id: 2, label: 'Living Room', href: '/webstory/living-room' },
  { id: 3, label: 'Bedroom', href: '/webstory/bedroom' },
  { id: 4, label: 'Dining & Kitchen', href: '/webstory/dining-kitchen' },
  { id: 5, label: 'Furniture Fiesta', href: '/webstory/furniture-fiesta' },
  { id: 6, label: 'Trend Alert', href: '/webstory/trend-alert' },
];
export default function VideoCarousel({ items }: any) {
  return (
    <div className="container-fluid mx-auto rounded-lg">
      <div className="py-5 md:p-7">
        <SectionHeader className="mb-4 md:mb-6">{items?.title}</SectionHeader>

        {/* Navigation Tabs */}
        {/* <div className="bg-lightgrayColor p-4 pb-0 rounded-sm mb-6">
                    <div className="flex gap-6">
                        {navLinks.map((link) => {
                            const isActive = router.asPath === link.href;
                            return (
                                <CustomLink
                                    key={link.id}
                                    href={link.href}
                                    className={`font-pangrammedium text-sm pb-3 tracking-wider ${isActive
                                        ? "text-primaryBg border-b-2 border-primaryBg"
                                        : "text-secondarytext hover:text-primaryBg"
                                        }`}
                                >
                                    {link.label}
                                </CustomLink>
                            );
                        })}
                    </div>
                </div> */}

        {/* Swiper */}
        <div className="grid grid-col-1 gap-4 md:grid-cols-4">
          {items?.products?.map((item: any) => (
            <div key={item?.product_id}>
              <CustomLink
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item.url}`}
              >
                <div className="bg-white rounded-md shadow-md border border-secondary200 p-1.5 pb-3 mb-3 relative block w-full text-left">
                  <div className="md:h-full rounded object-fill overflow-hidden">
                    <div className="object-contain h-full w-full md:min-h-[500px] cursor-pointer overflow-hidden">
                      <div className="h-auto rounded overflow-hidden relative">
                        <WsHttpsImage
                          src={item?.image}
                          width={500} // or desired size for desktop
                          height={300} // approximate height for desktop
                          alt={item?.alt}
                          className="rounded-md"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="pt-2 px-1 my-1 mb-2 min-h-12 md:min-h-12 text-sm md:text-sm font-medium font-pangrammedium tracking-wide text-secondarytext line-clamp-2">
                    {item.name}
                  </p>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: he.decode(item.description),
                    }}
                    className="font-pangramregular text-secondary700 text-xs line-clamp-3 text-ellipsis mb-3 tracking-wide"
                  />
                  <p className="text-xs tracking-wide font-pangramregular text-primaryBg">
                    {' '}
                    {convertDate(item?.date_added)}
                  </p>
                </div>
              </CustomLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
