import React from 'react'
import Topsection from './living-room-design/TopSection'
import ShortContent from './living-room-design/ShortContent'
import DesginList from './living-room-design/DesginList'
import WhyChooseUs from './WhyChooseUs'
import Image from 'next/image'

export default function LivingRoomDesign() {
    return (
        <div>
            <Topsection />
            <ShortContent />
            <DesginList />
            <div className='my-5 md:my-10'>
                <WhyChooseUs />
            </div>
            <div className='container-fluid'>
                <Image src={'/images/interior-new/get-estimation-banner.jpg'} alt='Get Estimation' width={1200} height={400} className='h-auto w-auto' />
            </div>
            {/* <BestSelling /> */}
        </div>
    )
}
