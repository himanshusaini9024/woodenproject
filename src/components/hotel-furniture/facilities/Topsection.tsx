import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Topsection = () => {
    return (
        <div>
            <div className="bg-cover md:bg-top mt-16 md:mt-0 h-60 bg-left md:h-3/4 bg-no-repeat w-full" style={{ backgroundImage: "url('/images/hotel-furniture/facility-banner.jpg')" }}>
                <div className='container-fluid mx-auto'>
                    <div className='px-2 md:px-0 py-12 md:py-36'>
                        <h1 className='font-pangramregular text-font20 md:text-font28 tracking-wider text-white text-left mb-3'>Our Facility</h1>
                        <p className='block font-pangramlight text-font13 md:text-font15 text-gray-200 tracking-wide text-left max-w-80 !leading-5'>We bring together design, technology, and scale to make quality furniture more accessible.
                        </p>
                        <span className="w-20 border border-primaryBg block mt-4"></span>
                        <Link href="#gallery" scroll={false} className='font-pangrammedium tracking-wide text-white uppercase mt-3 md:mt-8 flex items-center gap-2'>Production Gallery<ArrowRight className='w-5'></ArrowRight></Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Topsection
