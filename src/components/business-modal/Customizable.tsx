import Image from 'next/image';
import React from 'react'

const customizationOptions = [
    {
        id: 1,
        title: "Fabrics",
        description: "Choose from 100+ fabrics for every décor style.",
        image: "/images/bulk-order/fabric.jpg", // replace with your image path
    },
    {
        id: 2,
        title: "Materials",
        description:
            "Choose materials that fit your purpose—solid wood, engineered wood, glass, or mix & match.",
        image: "/images/bulk-order/material.jpg",
    },
    {
        id: 3,
        title: "Size",
        description: "Get custom and tailor-fit furniture to complement your space.",
        image: "/images/bulk-order/size.jpg",
    },
];

const Customizable = () => {
    return (
        <div className='container-fluid'>
            <section className=" md:pt-14 pb-8 border-b border-secondary200">
                {/* Title */}
                <div className="text-center mb-5 md:mb-14 pt-5 md:pt-0">
                    <h2 className="text-lg tracking-wide md:text-3xl font-redhatMedium text-primaryBg uppercase">
                        Customization Available
                    </h2>
                    <p className="text-sm md:text-font15 text-secondarytext md:mt-1 font-redhatRegular tracking-wide">
                        Customize every detail to create interiors that are uniquely yours.
                    </p>
                    <p className="border-b w-40 mx-auto pt-3 md:pt-5" />
                </div>

                {/* Cards */}
                <div className="overflow-x-auto md:overflow-visible">
                    <div
                        className="flex md:grid md:grid-cols-3 gap-3"
                    >
                        {customizationOptions.map((item) => (
                            <div
                                key={item.id}
                                className="relative rounded-lg overflow-hidden shadow-md flex-shrink-0 w-80 md:w-auto group cursor-pointer"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={400}
                                    height={400}
                                    className="w-full h-auto md:h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute bottom-4 left-0 px-4 h-20">
                                    <h3 className="text-white font-redhatMedium tracking-wide text-lg md:text-xl">
                                        {item.title}
                                    </h3>
                                    <p className="text-white text-sm mt-1 font-redhatRegular tracking-wide">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>

    )
}

export default Customizable
