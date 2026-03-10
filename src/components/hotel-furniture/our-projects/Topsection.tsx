import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Topsection = () => {
    return (
        <div>
            <div className="bg-cover md:bg-top mt-16 md:mt-0 h-60 bg-left md:h-3/4 bg-no-repeat w-full" style={{ backgroundImage: "url('/images/hotel-furniture/hotel-banner.jpg')" }}>
                <div className='container-fluid mx-auto'>
                    <div className='px-2 md:px-0 py-14 md:py-36'>
                        <h1 className='font-pangramregular text-font20 md:text-font28 tracking-wider text-white text-left mb-3'>Our Projects</h1>
                        <p className='block font-pangramlight text-font13 md:text-font15 text-gray-200 tracking-wide text-left max-w-96 !leading-5'>Discover premium hotel furniture for rooms, lobbies, and restaurants. Crafted for elegance and guest comfort.</p>
                        <span className="w-20 border border-primaryBg block mt-4"></span>
                        <Link href='/hotel-furniture/our-projects#our-projects' className='font-pangrammedium tracking-wide text-white uppercase mt-3 md:mt-8 flex items-center gap-2'>DISCOVER PROJECTS<ArrowRight className='w-5' /></Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Topsection
