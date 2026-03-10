import React, { useState } from 'react';
import Link from 'next/link';
import Fancybox from '@/components/common/fancybox';
import WsImage from '@/components/common/WsImage';

interface ProjectImage {
    project_image_id: number;
    img_title: string;
    img_alt: string;
    img_sort: number;
    img_url: string;
    project_id: number;
    img_type: number;
}

interface GroupedImageData {
    [section: string]: ProjectImage[];
}

interface Props {
    images: GroupedImageData;
}

const Projects = ({ images }: Props) => {
    const tabs = Object.keys(images);
    const [activeTab, setActiveTab] = useState(tabs[0]);

    return (
        <div className='py-5 md:py-20 border-y border-secondary200'>
            <div className='container-fluid mx-auto'>
                <h2 className='font-pangrammedium text-font20 md:text-font24 tracking-wide text-secondarytext mb-4'>
                    Photo Gallery
                </h2>

                {/* Tabs */}
                <ul className='tabination mb-8 block md:flex md:whitespace-normal whitespace-nowrap overflow-x-auto md:overflow-hidden scrollbar-hide'>
                    {tabs.map((tab) => (
                        <li
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`inline-block font-pangramregular border rounded-3xl px-3 py-2 mr-1 md:mr-3 cursor-pointer ${activeTab === tab
                                ? 'border-primaryBg text-primaryBg'
                                : 'border-secondary400 text-secondary700'
                                }`}
                        >
                            {tab}
                        </li>
                    ))}
                </ul>

                {/* Gallery */}
                <Fancybox
                    options={{
                        Carousel: { infinite: false },
                        Hash: false,
                    }}
                >
                    <div className='project-list flex flex-wrap gap-2 justify-start'>
                        {images[activeTab]?.map((img) => (
                            <Link
                                key={img.project_image_id}
                                href={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL || ''}${img.img_url}`}
                                data-fancybox='gallery'
                                data-caption={img.img_alt || img.img_title}
                                className='w-[48%] md:w-[32%] mb-0 md:mb-7'
                            >
                                <WsImage
                                    src={img.img_url}
                                    alt={img.img_alt || 'Project Image'}
                                    width={500}
                                    height={500}
                                    className='rounded-sm mb-0 md:mb-4'
                                />
                            </Link>
                        ))}
                    </div>
                </Fancybox>
            </div>
        </div>
    );
};

export default Projects;
