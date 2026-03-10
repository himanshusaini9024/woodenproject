
import React from 'react'
import CustomLink from '../CustomLink'
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage'
import { SectionHeader } from "../ui/typography"


export const furnishingData = {
    title: 'Home Furnishing',
    subtitle: 'Because Home Is Where Life Happens',
    href: 'home-furnishing',
    items: [
        {
            title: 'Sofa Covers',
            url: '/sofa-covers',
            image: {
                src: 'data/sofa-covers/trinity/latte-beige-cashew-white/1.jpg',
                alt: 'Online Home Furnishing Sofa Covers',
            },
            price: 'From ₹ 699',
        },
        {
            title: 'Chair Covers',
            url: '/chair-covers',
            image: {
                src: 'data/union-service/cassia/Updated-images/looks/new-images/35.jpg',
                alt: 'Online Home Furnishing Chair Covers',
            },
            price: 'From ₹ 249',
        },
        {
            title: 'Cushion Covers',
            url: '/cushion-covers',
            image: {
                src: 'data/home-decors/cushions/sunforest-velvet-printed-patch-cushion-cover/set-of-2/7.jpg',
                alt: 'Online Home Furnishing Cushion Covers',
            },
            price: 'From ₹ 199',
        },
        {
            title: 'Bed Sheets',
            url: '/bed-sheets',
            image: {
                src: 'data/teeth+Indus/new-products/shay-rosy-bloom-percale-bedsheet/updated/updated/updated/1.jpg',
                alt: 'Online Home Furnishing Bed Sheets',
            },
            price: 'From ₹ 385',
        },
        {
            title: 'Carpets & Rugs',
            url: '/rugs-and-carpets',
            image: {
                src: 'data/presto-bazaar/new-listing/presto-bazaar-beige-traditional-polyester-carpet-beige-6-x-4-feet/1.jpg',
                alt: 'Online Home Furnishing Carpets & Rugs',
            },
            price: 'From ₹ 558',
        },
        {
            title: 'Table Linen',
            url: '/table-linen',
            image: {
                src: 'data/BLANC9/26-12/Table+Runners/B9TR30/1.jpg',
                alt: 'Online Home Furnishing Table Linens',
            },
            price: 'From ₹ 287',
        },
        {
            title: 'Curtains',
            url: '/curtains',
            image: {
                src: 'data/wooden-street-curtains/new+curtains/bloom--floral-print1-piece-curtain-orange-7-feet/1.jpg',
                alt: 'Online Home Furnishing Curtains',
            },
            price: 'From ₹ 380',
        },
        {
            title: 'Sofa Throws',
            url: '/sofa-throws',
            image: {
                src: 'data/home-decors/sofa-throws/Sashaa/rust-soft-chenille-throw/updated/SW-1.jpg',
                alt: 'Online Home Furnishing Sofa Throws',
            },
            price: 'From ₹ 699',
        },
    ],
}
const Furnishingcollection = () => {
    return (
        <section className="py-5 px-3 md:py-7 md:px-7 bg-[#F0F3FF] md:container mx-auto rounded-lg my-10">
            <div className="flex justify-between items-center mb-7">
                <div>
                    <SectionHeader>
                        {furnishingData.title}
                    </SectionHeader>
                    <p className="text-secondary700 font-redhatRegular tracking-wide text-xs md:text-sm">{furnishingData.subtitle}</p>
                    <p className='block md:hidden border-b border-secondary200 w-16 pt-2' />
                </div>
                <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}/${furnishingData.href}`}
                    className="rounded-3xl bg-white border border-secondary400 px-3 py-2 flex md:pt-2.5 gap-2 text-xs md:text-font14 font-pangrammedium tracking-wide uppercase text-secondary700 items-start "
                >
                    View All
                    <WsHttpsImage
                        src={'/images/categories/view-all-link-arrow.svg'}
                        alt="arrow"
                        width={17}
                        height={17}
                        quality={75}
                        className='hidden md:block'
                    />
                </CustomLink>
            </div>
            {/* ✅ Grid of Decor Items */}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-1 md:gap-4 pb-2">
                {furnishingData.items.map((item, index) => (
                    <div key={index}>
                        <CustomLink href={item.url} className="block bg-white p-1 md:p-2 rounded-lg pb-2 md:pb-4 shadow-sm">
                            <figure className="overflow-hidden rounded-md">
                                <WsHttpsImage
                                    src={item.image.src}
                                    alt={item.image.alt}
                                    width={500}
                                    height={500}
                                    quality={100}
                                    className="rounded-lg"
                                />
                            </figure>
                            <p className="mt-2 md:mt-3 text-center">
                                <span className="block font-medium font-redhatMedium tracking-wide text-font13 md:text-base text-secondarytext">{item.title}</span>
                                <span className="text-primaryBg md:text-secondary600 tracking-wide font-redhatRegular text-xs md:text-sm">{item.price}</span>
                            </p>
                        </CustomLink>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Furnishingcollection

