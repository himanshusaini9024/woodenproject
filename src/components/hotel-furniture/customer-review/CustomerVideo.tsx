import { Dialog, DialogClose, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import React from 'react'
import Image from 'next/image';

const CustomerVideo = () => {
    return (
        <div>
            <Dialog>
                <DialogTrigger asChild>
                    <Image
                        src="/images/hotel-furniture/customer-video-thumb.jpg"
                        alt="Video Thumbnail"
                        width={700}
                        height={700}
                        className="w-full cursor-pointer md:rounded-3xl shadow-lg"
                    />
                </DialogTrigger>

                <DialogContent className="max-w-4xl p-0 aspect-video">
                    <DialogClose asChild>
                        {/* <button
                            className="absolute top-2 right-2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-1 transition"
                            aria-label="Close"
                        >
                            <X size={20} />
                        </button> */}
                    </DialogClose>
                    <iframe
                        className="w-full h-full rounded-md"
                        src="https://www.youtube.com/embed/dLosdCVLYFA?si=RJneUBm_69mpGqLO&autoplay=1"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default CustomerVideo


