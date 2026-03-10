
import React from 'react'
const Topsection = () => {

    return (
        <div className='container-fluid'>
            <div
                className="
                    bg-no-repeat bg-cover md:mt-0 h-96 md:h-3/5
                    bg-[url('/images/interior-new/how-it-work-banner-m.jpg')] 
                    md:bg-[url('/images/interior-new/living-design-banner.jpg')] mx-2 md:mx-0 rounded-lg md:rounded-radius12 mb-5 md:mb-0" >

                <div className="px-2 md:px-0 pt-72 md:pt-60 md:pb-16">
                    <h1 className="font-redhatMedium text-font20 md:text-3xl tracking-wider text-white text-center">
                        Perfect Living Room Designs
                    </h1>
                    <p className="block font-redhatRegular text-base md:text-lg text-gray-200 tracking-wide text-center !leading-5">
                        for your home
                    </p>
                    <button
                        className="w-auto mx-auto block rounded-full bg-primaryBg tracking-wide mt-5 text-white px-7 py-4 text-base font-redhatMedium hover:bg-orange-600 transition"
                    >
                        Book a <span className='text-[#FBEA52]'>FREE</span> Consultation
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Topsection
