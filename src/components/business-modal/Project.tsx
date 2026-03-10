import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "../ui/card";
import { ArrowLeftCircle, ArrowRight, ArrowRightCircle } from "lucide-react";
import Link from "next/link";

interface HeroSwiperProps {
    product?: any;
}

export default function ClientsProjects({ product }: HeroSwiperProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [progress, setProgress] = useState<number[]>([0]);

    const projectImages = [
        "/images/bulk-order/project/project1.jpg",
        "/images/bulk-order/project/project2.jpg",
        "/images/bulk-order/project/project3.jpg",
    ];

    const clients = [
        { name: "Aloof", logo: "/images/bulk-order/project/aloof.png" },
        { name: "Lotus County", logo: "/images/bulk-order/project/tlc.png" },
        { name: "Crimson Lotus", logo: "/images/bulk-order/project/crimson-lotus.png" },
        { name: "Chunda", logo: "/images/bulk-order/project/chunda.png" },
        { name: "Chittargarh", logo: "/images/bulk-order/project/cheetahgrah.png" },
        { name: "Tatsaraasa", logo: "/images/bulk-order/project/tatsaraasa.png" },
        { name: "Villa Paradise", logo: "/images/bulk-order/project/villa-paradise.png" },
        { name: "Kireina", logo: "/images/bulk-order/project/kireina.png" },
        { name: "Polo Towers", logo: "/images/bulk-order/project/polo-tower.png" },
        { name: "Tree of Life", logo: "/images/bulk-order/project/tree-of-life.png" },
        { name: "The Purple", logo: "/images/bulk-order/project/the-purple.png" },
        { name: "Kananwas", logo: "/images/bulk-order/project/kananwas.png" },
    ];

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
        setProgress([0]);
    }, [emblaApi]);

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on("select", onSelect);
        onSelect();
    }, [emblaApi, onSelect]);

    return (
        <section className="py-10 md:py-12 container-fluid relative border-b border-secondary200">
            {/* Title */}
            <div className="text-center mb-8 md:mb-14">
                <h2 className="text-lg md:text-3xl font-redhatMedium tracking-wide md:font-redhatRegular text-secondarytext">
                    Our Projects & Clients
                </h2>
                <p className="text-sm md:text-font15 text-secondary600 md:mt-1 font-redhatRegular tracking-wide">
                    Designing Homes, Offices, And Hospitality With Purpose.
                </p>
            </div>

            <div className="block md:flex justify-between gap-5">
                {/* Left: Carousel */}
                <div className="relative w-full md:w-1/2 rounded-lg">
                    <div className="overflow-hidden rounded-lg" ref={emblaRef}>
                        <div className="flex rounded-lg">
                            {projectImages.map((src, index) => (
                                <Card
                                    key={index}
                                    className="flex-[0_0_100%] md:flex-[0_0_100%] rounded-lg border-none shadow-none mx-1"
                                >
                                    <CardContent className="p-0">
                                        <Image
                                            src={src}
                                            alt={`Project ${index + 1}`}
                                            width={800}
                                            height={800}
                                            className="rounded-lg object-cover w-full h-auto aspect-square"
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Prev/Next buttons */}
                    {!product && projectImages.length > 1 && (
                        <>
                            <button
                                className="hidden md:block absolute  left-auto right-16 bottom-4 "
                                onClick={scrollPrev}
                            >
                                <ArrowLeftCircle className="text-gray-50 w-8 h-8" />
                            </button>
                            <button
                                className="hidden md:block absolute  right-4 bottom-4 "
                                onClick={scrollNext}
                            >
                                <ArrowRightCircle className="text-gray-50 w-8 h-8" />
                            </button>
                        </>
                    )}

                    {/* Dots for mobile */}
                    {!product && projectImages.length > 1 && (
                        <div className="md:hidden flex justify-center mt-4 gap-2">
                            {projectImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        emblaApi?.scrollTo(idx);
                                        setProgress(new Array(projectImages.length).fill(0));
                                    }}
                                    className={`relative h-1 rounded-full bg-secondary200 overflow-hidden ${selectedIndex === idx ? "w-8" : "w-5"
                                        }`}
                                >
                                    <span
                                        className="absolute left-0 top-0 h-full rounded-full bg-primaryBg transition-all"
                                        style={{
                                            width: `${progress[idx] || 0}%`,
                                        }}
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right logos */}
                <div className="grid grid-rows-3 md:grid-rows-4 gap-2 [grid-auto-columns:minmax(150px,1fr)] [grid-auto-flow:column] overflow-x-auto my-5 md:my-0 w-full md:w-1/2 md:grid-cols-3">
                    {clients.map((client, index) => (
                        <div key={index}>
                            <Image
                                src={client.logo}
                                alt={client.name}
                                width={60}
                                height={60}
                                className="md:object-cover w-auto h-auto"
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="text-center mt-8 md:mt-14 mb-5">
                <Link href={'/hotel-furniture/our-projects'} className="inline-flex justify-center gap-2 font-redhatMedium text-sm md:text-base text-secondarytext tracking-wide border border-secondary300 rounded-full px-8 py-2 hover:bg-lightgrayColor transition-all">
                    View All Projects
                    <ArrowRight className="text-secondary700 w-5 h-5" />
                </Link>
            </div>
        </section>
    );
}
