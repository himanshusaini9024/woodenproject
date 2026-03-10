import LazyLoadWrapper from '@/components/lazyLoad/LazyLoadWrapper'
import LazyVideo from '@/components/LazyVideo'
import { VideoIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const StoreVideo = () => {
    return (
        <LazyLoadWrapper>
            <div className='bg-[#FFE6D1] py-2 px-2 flex justify-center items-center gap-3 rounded-lg'>
                <div className="overflow-hidden rounded-sm w-3/5 relative h-36">
                    <Image src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/videobefore.png?v=1`} alt="" width={100} height={100} className='w-full h-full aspect-square absolute left-0 top-0' />
                    <LazyVideo
                        src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/homenew-production/experience-stores/store.mp4`}
                        poster={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/homenew-production/experience-stores/store-thumb.png`}
                        className="cursor-pointer overflow-hidden rounded-sm h-full w-full"
                        onClick={(e) => {
                            const video = e.currentTarget;
                            if (video.paused) {
                                video.play();
                            } else {
                                video.pause();
                            }
                        }}
                    />
                </div>
                <div className='w-2/5'>
                    <p className='text-xl font-bold font-redhatMedium text-secondarytext tracking-wide'>Shop <span className='text-successColor uppercase relative'>live<i className='animate-pulse w-2 h-2 bg-successColor inline-block rounded-full absolute -right-3 top-0'></i></span></p>
                    <p className='text-secondarytext font-redhatMedium text-sm tracking-wide'>With Our Expert & Get the Best Deal</p>
                    <p onClick={() => window.Popin?.('open')} className='inline-flex items-center justify-center gap-2 text-primaryBg font-redhatMedium text-sm bg-white rounded-full py-1 px-2 border border-primaryBg mt-2'>
                        <span className='bg-primaryBg rounded-full w-6 h-6 inline-block p-1'><VideoIcon className="text-white w-4 h-4 fill-white animate-pulse" /></span>
                        Call Now
                    </p>
                </div>
            </div>
        </LazyLoadWrapper>
    )
}

export default StoreVideo
