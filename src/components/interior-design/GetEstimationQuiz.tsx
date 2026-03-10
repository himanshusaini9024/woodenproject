
import { CheckIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'

const options = [
    {
        id: "new-home",
        label: "New Home Interior",
        img: "/images/interior-new/design-steps/full-interior-home.jpg", // replace with your image path
    },
    {
        id: "renovation",
        label: "Renovation",
        img: "/images/interior-new/design-steps/renovation.jpg", // replace with your image path
    },

];

const secondoptions = [
    {
        id: "apartment",
        label: "Apartment",
        img: "/images/interior-new/design-steps/apartment.jpg", // replace with your image path
    },
    {
        id: "villas",
        label: "Villas",
        img: "/images/interior-new/design-steps/villas.jpg", // replace with your image path
    },
    {
        id: "house",
        label: "House",
        img: "/images/interior-new/design-steps/house.jpg", // replace with your image path
    },
]

const thirdoptions = [
    {
        id: "mdfWardrobe",
        label: "Modular Wardrobes",
        img: "/images/interior-new/design-steps/modular-wardrobe.jpg", // replace with your image path
    },
    {
        id: "mdfKitchen",
        label: "Modular Kitchen",
        img: "/images/interior-new/design-steps/modular-kitchen.jpg", // replace with your image path
    },
    {
        id: "mdfTvunits",
        label: "Modular Tv Units",
        img: "/images/interior-new/design-steps/modular-tv-unit.jpg", // replace with your image path
    },
    {
        id: "mdfStudyTables",
        label: "Modular Study Tables",
        img: "/images/interior-new/design-steps/modular-study-tables.jpg", // replace with your image path
    },
    {
        id: "crockeryUnit",
        label: "Crockery Units",
        img: "/images/interior-new/design-steps/crockery-unit.jpg", // replace with your image path
    },
    {
        id: "poojaShelves",
        label: "Pooja Shelves",
        img: "/images/interior-new/design-steps/pooja-shelves.jpg", // replace with your image path
    }, {
        id: "floyerDesign",
        label: "Floyer Designs",
        img: "/images/interior-new/design-steps/cabinets.jpg", // replace with your image path
    },
    {
        id: "decorLight",
        label: "Light & Decor",
        img: "/images/interior-new/design-steps/decor-light.jpg", // replace with your image path
    },
]


export default function GetEstimationQuiz() {
    const [step, setStep] = useState(1);
    const [selected, setSelected] = useState("New Home Interior");


    return (
        <div className='bg-lightgrayColor'>
            <div className="container-fluid mx-auto py-16">
                {/* STEP 1 */}
                {step === 1 && (
                    <div className="w-full max-w-3xl text-center mx-auto">
                        <h2 className="text-xl md:text-3xl font-redhatMedium tracking-wide text-secondarytext text-center">
                            What are you looking for?
                        </h2>
                        <p className="text-sm md:text-base font-redhatRegular tracking-wide text-secondary700 text-center mt-1">
                            Designing multiple spaces? Pick the room you want to start with!
                        </p>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                            {options.map((option) => (
                                <div
                                    key={option.id}
                                    onClick={() => setSelected(option.label)}
                                    className={`relative cursor-pointer rounded-xl bg-white p-2 border shadow-sm overflow-hidden transition-all duration-300 ${selected === option.label
                                        ? ""
                                        : "border-gray-200 hover:shadow-md"
                                        }`}
                                >
                                    <Image
                                        src={option.img}
                                        alt={option.label}
                                        width={300}
                                        height={300}
                                        className="w-full h-auto rounded-lg"
                                    />

                                    {selected === option.label && (
                                        <div className="absolute top-5 right-5 bg-primaryBg font-redhatMedium text-white rounded-full p-1 w-8 h-8">
                                            <CheckIcon className='w-6 h-6' />
                                        </div>
                                    )}

                                    <div className="p-3 text-center text-base tracking-wide text-secondarytext font-redhatMedium ">
                                        {option.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Next Button */}
                        <button
                            onClick={() => setStep(2)}
                            disabled={!selected}
                            className={`mt-10 px-10 py-3 text-md tracking-wide rounded-full font-redhatMedium shadow-md transition 
                            ${selected
                                    ? "bg-primaryBg text-white hover:bg-primary700"
                                    : "bg-secondary400 text-secondary600 cursor-not-allowed"
                                }`}
                        >
                            Next
                        </button>
                    </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                    <div className="text-center mx-auto">
                        <h2 className="text-xl md:text-3xl font-redhatMedium tracking-wide text-secondarytext text-center">
                            Your Home is a
                        </h2>
                        <p className="text-sm md:text-base font-redhatRegular tracking-wide text-secondary700 text-center mt-1">
                            Designing multiple spaces? Pick the room you want to start with!
                        </p>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                            {secondoptions.map((option) => (
                                <div
                                    key={option.id}
                                    onClick={() => setSelected(option.label)}
                                    className={`relative cursor-pointer rounded-xl bg-white p-2 border shadow-sm overflow-hidden transition-all duration-300 ${selected === option.label
                                        ? ""
                                        : "border-gray-200 hover:shadow-md"
                                        }`}
                                >
                                    <Image
                                        src={option.img}
                                        alt={option.label}
                                        width={300}
                                        height={300}
                                        className="w-full h-auto rounded-lg"
                                    />

                                    {selected === option.label && (
                                        <div className="absolute top-5 right-5 bg-primaryBg font-redhatMedium text-white rounded-full p-1 w-8 h-8">
                                            <CheckIcon className='w-6 h-6' />
                                        </div>
                                    )}

                                    <div className="p-3 text-center text-base tracking-wide text-secondarytext font-redhatMedium ">
                                        {option.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Next Button */}
                        <div className='flex mt-10 justify-center gap-4 '>
                            <button
                                onClick={() => setStep(1)}
                                className=" px-10 py-3 bg-secondary300 text-md tracking-wide rounded-full font-redhatMedium shadow-md transition "
                            >
                                Back
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                disabled={!selected}
                                className={` px-10 py-3 text-md tracking-wide rounded-full font-redhatMedium shadow-md transition 
                            ${selected
                                        ? "bg-primaryBg text-white hover:bg-primary700"
                                        : "bg-secondary400 text-secondary600 cursor-not-allowed"
                                    }`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (

                    <div className="text-center mx-auto">
                        <h2 className="text-xl md:text-3xl font-redhatMedium tracking-wide text-secondarytext text-center">
                            Which room are you designing?
                        </h2>
                        <p className="text-sm md:text-base font-redhatRegular tracking-wide text-secondary700 text-center mt-1">
                            Designing multiple spaces? Pick the room you want to start with!
                        </p>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
                            {thirdoptions.map((option) => (
                                <div
                                    key={option.id}
                                    onClick={() => setSelected(option.label)}
                                    className={`relative cursor-pointer rounded-xl bg-white p-2 border shadow-sm overflow-hidden transition-all duration-300 ${selected === option.label
                                        ? ""
                                        : "border-gray-200 hover:shadow-md"
                                        }`}
                                >
                                    <Image
                                        src={option.img}
                                        alt={option.label}
                                        width={300}
                                        height={300}
                                        className="w-full h-auto rounded-lg"
                                    />

                                    {selected === option.label && (
                                        <div className="absolute top-5 right-5 bg-primaryBg font-redhatMedium text-white rounded-full p-1 w-8 h-8">
                                            <CheckIcon className='w-6 h-6' />
                                        </div>
                                    )}

                                    <div className="p-3 text-center text-base tracking-wide text-secondarytext font-redhatMedium ">
                                        {option.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='my-10 flex justify-center gap-4 items-center'>
                            <p className='font-redhatMedium text-xl text-secondarytext'>I have a budget of</p>
                            <div className="w-full max-w-xs">
                                <select
                                    id="budget"
                                    name="budget"
                                    className="block w-full rounded-sm border border-secondary200 bg-white px-3 font-redhatRegular tracking-wide py-3 text-secondarytext shadow-sm focus:border-secondary400 focus:ring-secondary400"
                                >
                                    <option value="">-- Select Budget --</option>
                                    <option value="100000">₹2L - ₹5L</option>
                                    <option value="200000">₹5L - ₹10L</option>
                                    <option value="300000">₹10L - ₹15L</option>
                                </select>
                            </div>
                        </div>

                        {/* Next Button */}
                        <div className='flex mt-10 justify-center gap-4 '>
                            <button
                                onClick={() => setStep(2)}
                                className=" px-10 py-3 bg-secondary300 text-md tracking-wide rounded-full font-redhatMedium shadow-md transition "
                            >
                                Back
                            </button>
                            <button
                                onClick={() => setStep(4)}
                                disabled={!selected}
                                className={` px-10 py-3 text-md tracking-wide rounded-full font-redhatMedium shadow-md transition 
                            ${selected
                                        ? "bg-primaryBg text-white hover:bg-primary700"
                                        : "bg-secondary400 text-secondary600 cursor-not-allowed"
                                    }`}
                            >
                                Next
                            </button>
                        </div>
                    </div>

                )}
                {/* STEP 4 */}
                {step === 4 && (
                    <div className='text-center font-redhatRegular'>
                        <p className='bg-successColor inline-block w-8 h-8 rounded-full p-1 animate-bounce'>
                            <CheckIcon className='text-white' />
                        </p>
                        <p className='text-2xl text-secondarytext font-redhatMedium tracking-wide mb-3'>Thank You</p>
                        <p className='text-sm tracking-wide text-secondary700'>Our design expert will connect with you shortly to help create your dream space.</p>
                        <Link href={'/'} className='px-6 py-2 bg-primaryBg font-redhatMedium tracking-wide text-white text-base inline-block my-5 rounded-full'>
                            Explore Designs
                        </Link>

                        <p className='text-secondarytext font-redhatMedium text-lg mt-10'>
                            No Thanks
                            <Link href={'/'} className='block underline text-primaryBg text-sm font-redhatRegular tracking-wide'>
                                I Want to visit design center
                            </Link>
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}


