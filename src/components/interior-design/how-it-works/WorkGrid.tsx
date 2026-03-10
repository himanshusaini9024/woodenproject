import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import Image from 'next/image';
import React from 'react'
import { useDispatch } from 'react-redux';


const stepsData = [
    {
        id: "01",
        title: "Get free consultation with Your Designer",
        desc: `Meet your designer! The more we know about you, the better your dream home will come to life. Chat with your designer and get personalized designs—and a quote—just for you.`,
        // btnText: "Fill Your Form",
        img: "/images/interior-new/howitwork1.jpg",
        reverse: false,
    },
    {
        id: "02",
        title: "Help Us Know You",
        desc: `Tell us about you and your space! Take our style quiz and share details about your room, budget, and lifestyle. Pets, kids, partners? We want to know everyone! Once we have your info, our designers get to work crafting designs you’ll love.`,
        btnText: "",
        img: "/images/interior-new/howitwork2.jpg",
        reverse: true,
    },
    {
        id: "03",
        title: "Get Your First Design",
        desc: `Your first design is here! See your room come to life in 3D, with immersive layouts and design ideas. Explore every corner with our bird’s-eye and 360° views—it’s like walking through your new space before it exists.`,
        btnText: "",
        img: "/images/interior-new/howitwork3.jpg",
        reverse: false,
    },
    {
        id: "04",
        title: "Work With Designers to Refine",
        desc: `Tweak, swap, and play! Your first design is just the beginning. Work with designers in order to try new layouts, furniture, and styles until it’s perfect for you.`,
        btnText: "",
        img: "/images/interior-new/howitwork4.jpg",
        reverse: true,
    },
    {
        id: "05",
        title: "Shop & Install with Free Delivery",
        desc: `Ready to make it real? Shop your full design—or just the pieces you love—with one easy checkout. We even offer exclusive discounts, so you get the best deals on top of our already-great prices.
`,
        btnText: "",
        img: "/images/interior-new/howitwork5.jpg",
        reverse: false,
    },
];

const WorkGrid = () => {
    const dispatch = useDispatch();
    return (
        <div className="container-fluid mx-auto py-12 space-y-6 md:space-y-16">
            {stepsData.map((step, index) => (
                <div
                    key={index}
                    className={`flex flex-col md:flex-row justify-center gap-5 md:gap-10 items-center ${step.reverse ? "md:flex-row-reverse" : ""
                        }`}
                >
                    {/* Text Section */}
                    <div className="space-y-2 md:space-y-4 max-w-xl">
                        <p className="text-secondary200 text-4xl md:text-5xl font-redhatMedium text-center md:text-left">{step.id}

                        </p>
                        <h2 className="text-xl md:text-2xl tracking-wide font-redhatMedium text-secondarytext text-center md:text-left">
                            {step.title}
                        </h2>
                        <div className="text-secondary700 text-sm md:text-font15 !leading-6 tracking-wide font-redhatRegular text-center md:text-left" dangerouslySetInnerHTML={{ __html: step?.desc }} />
                        {step.btnText && (
                            <button className="px-6 py-2 border block font-redhatMedium tracking-wide text-font15 md:text-base border-primaryBg bg-primary100 text-primaryBg rounded-full hover:bg-white hover:text-primary800 transition-all mx-auto md:ml-0">
                                {step.btnText}
                            </button>
                        )}
                    </div>

                    {/* Image Section */}
                    <div>
                        <Image
                            src={step.img}
                            alt={step.title}
                            width={600}
                            height={400}
                            className="rounded-lg object-cover"
                        />
                    </div>
                </div>
            ))}

            <div className=' text-center'>

                <p className='text-xl md:text-3xl font-redhatMedium text-secondarytext mb-5'>Let’s create your perfect space</p>
                <Button onClick={() =>
                    dispatch(
                        setConsultationModalState({
                            sourceId: 48,
                            notes: 'Lead from CTA Label: Get Free Estimate',
                        })
                    )
                }
                    className='bg-primaryBg text-base tracking-wide font-redhatMedium rounded-full px-5 hover:bg-primary700 mb-5'>Talk to a Designer</Button>
            </div>
        </div>
    )
}

export default WorkGrid
