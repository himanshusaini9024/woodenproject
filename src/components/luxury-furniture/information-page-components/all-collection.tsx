import WsImage from '@/components/common/WsImage';
import CustomLink from '@/components/CustomLink';
import { SectionHeader } from '@/components/ui/typography';

export default function AllCollection({ products }: any) {
    return (
        <section
            id="AllLuxuryCollectionProducts"
            className="px-3 md:px-7 container-fluid mx-auto rounded-lg md:py-14"
        >
            <SectionHeader className="mb-8 text-center pb-1 md:pb-0 text-font17 md:text-font22 uppercase tracking-wide font-redhatMedium md:font-redhatRegular text-secondarytext whitespace-nowrap">
                Explore All Products
            </SectionHeader>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-1 md:gap-4 pb-5 mb-4 md:mb-0 md:pb-2 items-stretch md:items-start">
                {products?.allcollection?.map((item: any) => (
                    <CustomLink
                        href={item?.url}
                        key={item?.url}
                        webengageEvent="Category Grid "
                        webengageProps={{
                            'Banner Name': item?.alt,
                            'Banner Category': 'Category Grid',
                            section: 'Category Grid ',
                            Source: 'Home',
                        }}
                        className="inline-block md:block p-0.5 md:p-0 pb-2 md:pb-4 mb-1 md:mb-0 align-top"
                    >
                        <figure className="overflow-hidden rounded-lg">
                            <WsImage
                                src={item?.image}
                                alt={item?.alt}
                                width={500}
                                height={500}
                                quality={100}
                                className="rounded-lg transition-all"
                            />
                        </figure>
                        <span className="block mt-2 md:mt-3 font-medium font-redhatRegular md:tracking-wide text-center text-xs md:text-base uppercase text-secondarytext">
                            {item.name}
                        </span>
                        <div className="mt-1 flex justify-center items-center space-x-3">
                            <span className="text-xs md:text-sm leading-6 tracking-wide font-redhatRegular text-darkColor">
                                {item.price}
                            </span>
                            <span className="text-xs md:text-sm leading-6 line-through tracking-wide font-redhatRegular text-secondary600">
                                {item.original_price}
                            </span>
                        </div>
                    </CustomLink>
                ))}
            </div>
        </section>
    );
}
