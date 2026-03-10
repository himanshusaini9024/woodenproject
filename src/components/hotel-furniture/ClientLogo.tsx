
import React from 'react'
import WsStaticImage from '../common/WsStaticImage'
import { useMediaQuery } from '@react-hook/media-query'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { clientdata } from './our-projects/ProjectList'

export default function ClientLogo() {
    const isMobile = useMediaQuery('(max-width: 767px)');
    return (
        <div className='clientLogo py-10 md:py-20 border-t md:border-0 '>
            <div className='container-fluid mx-auto px-4 group'>
                <div className='mb-5 md:mb-10 md:flex justify-between items-center'>
                    <div>
                        <h2 className='font-pangrammedium text-center md:text-left text-font20 md:text-font24 tracking-wide text-secondarytext'>Our Clients</h2>
                        <p className='font-pangramregular text-secondarytext text-center md:text-left tracking-wide mt-1 text-font13 md:text-font15'>Trusted by Hospitality Leaders</p>
                        <span className='w-20 mx-auto md:ml-0  border border-primaryBg block mt-3'></span>
                    </div>
                    <Link href='/hotel-furniture/our-projects#our-clients' className='hidden font-pangrammedium tracking-wide text-secondarytext md:flex items-center gap-1 border border-secondary500 px-4 py-2 rounded-3xl group-hover:bg-primaryBg group-hover:text-white transition-all group-hover:border-primaryBg'>View All <ArrowRight className='w-4'></ArrowRight></Link>
                </div>

                <div className='projectSlider'>
                    {isMobile ? (
                        <div className="flex flex-wrap justify-center gap-2">
                            {clientdata.map((client: any) => (
                                <figure key={client.id} className="w-[48%]">
                                    <WsStaticImage
                                        src={client.logo}
                                        alt={client.alt}
                                        width={500}
                                        height={500}
                                        className="w-auto h-auto mx-auto"
                                    />
                                </figure>
                            ))}
                        </div>
                    ) : (
                        <ul className='flex flex-wrap justify-start'>
                            {clientdata.map((client: any) => (
                                <li className='w-1/3 md:w-1/6 mb-5 px-2' key={client.id}>
                                    <figure>
                                        <WsStaticImage
                                            src={client.logo}
                                            alt={client.alt}
                                            width={500}
                                            height={500}
                                            className="w-auto h-auto mx-auto"
                                        />
                                    </figure>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <Link href='/hotel-furniture/our-projects#our-clients' className='md:hidden font-pangrammedium tracking-wide text-secondarytext flex justify-center items-center gap-1 border border-secondary500 px-4 py-2 mt-5 mx-auto max-w-60 rounded-3xl group-hover:bg-primaryBg group-hover:text-white transition-all group-hover:border-primaryBg'>View All <ArrowRight className='w-4'></ArrowRight></Link>
            </div>
        </div >
    )
}
