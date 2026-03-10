import React from 'react'
import styles from '@/components/infomation/MattressBedding/ShopByBrand/style.module.scss';
import { Dialog, DialogClose, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import WsStaticImage from '@/components/common/WsStaticImage';

export default function MattressVideoSection() {
    return (
        <div className='relative md:container mx-auto md:py-10 p-5'>
            <div className={styles.title}>
                <h2 className='font-pangrammedium text-center text-xl md:text-3xl text-[#1e385d] mb-2 md:mb-5'>The Making of Penguin Sleep</h2>
            </div>
            <Dialog>
                <DialogTrigger asChild>
                    <WsStaticImage
                        src="/images/penguin/penguin-movie-thumb.jpg"
                        alt="Video Thumbnail"
                        width={1200}
                        height={1000}
                        className="cursor-pointer md:rounded-xl shadow-lg mx-auto"
                    />
                </DialogTrigger>

                <DialogContent className="max-w-4xl p-0 aspect-video">
                    <DialogClose asChild>
                        <button
                            className="absolute top-2 right-2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-1 transition"
                            aria-label="Close"
                        >
                            <X size={20} />
                        </button>
                    </DialogClose>
                    <iframe
                        className="w-full h-full rounded-md"
                        src="https://www.youtube.com/embed/PSNhRPJg1IE?si=RJneUBm_69mpGqLO&autoplay=1"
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