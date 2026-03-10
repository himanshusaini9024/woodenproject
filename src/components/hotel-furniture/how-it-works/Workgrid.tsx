import WsStaticImage from '@/components/common/WsStaticImage'
import React from 'react'

const Workgrid = () => {
    return (
        <div className='bg-white md:bg-lightgrayColor py-10 md:py-20'>
            <div className='container-fluid mx-auto'>
                <h1 className='font-abhaylibrebold text-font25 md:text-5xl tracking-wide text-secondarytext'>Design Your Dream Space</h1>
                <p className='font-pangramregular tracking-wide text-secondary600 md:mt-1 text-sm md:text-font15'>Complete Furniture Solutions for Hospitality & Commercial Spaces</p>
                <p className='w-16 md:w-36 border border-secondary500 block mt-3'></p>

                <div className='block md:grid pt-10'>
                    <div className='block md:flex flex-row justify-center items-start md:gap-24 mb-5 md:mb-14'>
                        <div className='text-left w-full md:w-1/2 mb-5 md:mb-0'>
                            <p className='font-abhaylibrebold text-5xl md:text-8xl text-secondary300 block'>01</p>
                            <p className='font-abhaylibrebold text-2xl md:text-4xl text-secondarytext md:my-4'>Requirement Analysis</p>
                            <p className='font-pangramregular text-secondary600 tracking-wide md:w-3/4 leading-5'>We begin by thoroughly understanding your space, functional goals, and brand identity. Our team leverages advanced digital tools, VR walkthroughs, and deep design expertise to shape a practical and aesthetic project blueprint customized as per your business needs.</p>
                        </div>
                        <figure className='w-full md:w-1/2'>
                            <WsStaticImage src="/images/hotel-furniture/process1.jpg" width={700} height={700} alt="Process Image" className='mx-auto' />
                        </figure>
                    </div>
                    <div className='block md:flex flex-row-reverse justify-center items-start md:gap-24 mb-5 md:mb-14'>
                        <div className='text-left w-full md:w-1/2 mb-5 md:mb-0'>
                            <p className='font-abhaylibrebold text-5xl md:text-8xl text-secondary300 block'>02</p>
                            <p className='font-abhaylibrebold text-2xl md:text-4xl text-secondarytext md:my-4'>Design Visualization <br className='hidden md:inline'></br>& Quotation</p>
                            <p className='font-pangramregular text-secondary600 tracking-wide md:w-3/4 leading-5'>Custom 3D renders, VR experiences, and curated product suggestions are created for your review. A complete quotation is provided within 48 hours, allowing faster project evaluation and seamless approvals.</p>
                        </div>
                        <figure className='w-full md:w-1/2'>
                            <WsStaticImage src="/images/hotel-furniture/process2.jpg" width={700} height={700} alt="Process Image" className='mr-auto' />
                        </figure>
                    </div>
                    <div className='block md:flex flex-row justify-center items-start md:gap-24 mb-5 md:mb-14'>
                        <div className='text-left w-full md:w-1/2 mb-5 md:mb-0'>
                            <p className='font-abhaylibrebold text-5xl md:text-8xl text-secondary300 block'>03</p>
                            <p className='font-abhaylibrebold text-2xl md:text-4xl text-secondarytext md:my-4'>In-House Manufacturing <br className='hidden md:inline'></br>Excellence</p>
                            <div className=' md:w-3/4 '>
                                <p className='font-pangramregular text-secondary600 tracking-wide leading-5 mb-4'>With 15+ state-of-the-art dedicated manufacturing units spread across 15 lakh sq. ft., CNC technology, and skilled artisans, we deliver consistency, scalability, and speed.</p></div>
                            <p className='font-pangramregular text-secondary600 tracking-wide leading-5'>From prototyping to final production, every step is executed in-house, ensuring full control over quality and timelines for unmatched consistency and precision.</p>
                        </div>
                        <figure className='w-full md:w-1/2'>
                            <WsStaticImage src="/images/hotel-furniture/process-3.jpg" width={700} height={700} alt="Process Image" className='mx-auto' />
                        </figure>
                    </div>
                    <div className='block md:flex flex-row-reverse justify-center items-start md:gap-24 mb-0 md:mb-14'>
                        <div className='text-left w-full md:w-1/2 mb-5 md:mb-0'>
                            <p className='font-abhaylibrebold text-5xl md:text-8xl text-secondary300 block'>04</p>
                            <p className='font-abhaylibrebold text-2xl md:text-4xl text-secondarytext md:my-4'>Seamless Execution & Delivery</p>
                            <div className='md:w-3/4'>
                                <p className='font-pangramregular text-secondary600 tracking-wide leading-5 mb-4'>From manufacturing to last-mile delivery and on-site installation, we manage the entire process end-to-end.</p>
                                <p className='font-pangramregular text-secondary600 tracking-wide  leading-5'>With a strong network of 350+ delivery centers across India, we guarantee timely execution, standardized quality, and dedicated post-installation support, ensuring your project is delivered on time and on point.</p>

                            </div>
                        </div>
                        <figure className='w-full md:w-1/2'>
                            <WsStaticImage src="/images/hotel-furniture/process-4.jpg" width={700} height={700} alt="Process Image" className='mr-auto' />
                        </figure>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Workgrid
