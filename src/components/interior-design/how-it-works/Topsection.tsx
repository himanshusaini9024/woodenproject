
import React from 'react'
const Topsection = () => {
    //const dispatch = useDispatch();

    return (

        <div
            className="
                    bg-no-repeat bg-cover md:mt-0 h-96 md:h-3/5
                    bg-[url('/images/interior-new/how-it-work-banner-m.jpg')] 
                    md:bg-[url('/images/interior-new/how-it-work-banner.jpg')] mx-2 md:mx-0 rounded-lg md:rounded-none mb-5 md:mb-0" >
            <div className="container-fluid">
                <div className="px-2 md:px-0 pt-72 md:pt-96 md:pb-16">
                    <h1 className="font-redhatMedium text-font20 md:text-3xl tracking-wider text-white text-center">
                        Your Dream Home in 5 steps!
                    </h1>
                    <p className="block font-redhatRegular text-base md:text-lg text-gray-200 tracking-wide text-center !leading-5">
                        Here's how you can get started.
                    </p>
                </div>
            </div>
        </div>

    )
}

export default Topsection
