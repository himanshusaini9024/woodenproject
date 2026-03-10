import React from 'react'
import WsImage from '../common/WsImage'
import CustomLinkIOS from '../CustomLinkIOS'
import { useMediaQuery } from '@react-hook/media-query'

const banners = [
    {
        href: '/luxury-beds',
        mimage: 'data/ws-nextjs/luxury-beta/bedroom-banner-m.jpg',
        image: 'data/ws-nextjs/luxury-beta/bedroom-banner.jpg',
        alt: 'Luxury Beds',
        name: 'Luxury Beds Collection',
    },
]

const MidBanner = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    return (
        <div className="container-fluid mx-auto py-10">
            {banners.map((item, index) => (
                <CustomLinkIOS
                    key={index}
                    href={item.href}
                    className="block rounded-lg"
                    webengageEvent="Mid Banner Clicked"
                    webengageProps={{
                        bannerIndex: index,
                        'Banner Category': 'Mid banner',
                        section: 'Mid Banner',
                        Source: 'Home',
                    }}
                >
                    <WsImage
                        src={isMobile ? item.mimage : item.image}
                        alt={item.alt}
                        width={isMobile ? 372 : 1440}
                        height={isMobile ? 190 : 679}
                        title={item.name}
                        quality={100}
                        className="rounded-lg object-cover w-auto h-auto"
                    />
                </CustomLinkIOS>
            ))}
        </div>
    )
}

export default MidBanner
