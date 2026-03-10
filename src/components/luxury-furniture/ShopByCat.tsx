import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppDispatch } from "@/store";
import { showMenu } from "@/store/features/mobileMenuSlice";
import NextImage from "next/image";
import { useDispatch } from "react-redux";
import { MoreSvgIcon } from "../CommonSvg";
import CustomLinkIOS from "../CustomLinkIOS";
import { useEffect } from "react";

interface Category {
    id: number;
    name: string;
    href: string;
    image: string;
    alt: string;
}

interface TabData {
    tabName: string;
    items: Category[];
}

interface ShopByCategoriesProps {
    isMobile: boolean;
    showTab: boolean;
    items: {
        title: string;
        headingtag?: string;
        subtitle?: string;
        items: TabData[];
    };
}

const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
const CategoryCard = ({ item, isMobile }: { item: Category; isMobile?: boolean }) => (
    <CustomLinkIOS href={item.href} className="flex flex-col items-center text-center rounded-lg group">
        <figure className="min-h-20 md:min-h-48 overflow-hidden rounded-lg bg-lightgrayColor">
            <NextImage
                loading="eager"
                unoptimized
                key={item.id}
                src={`${s3path}${item.image}`}
                alt={item.alt || item.name}
                width={isMobile ? 76 : 204}
                height={isMobile ? 76 : 204}
                className="rounded-lg scale-[1.22] ml-1 md:ml-2 md:scale-[1.13] w-full md:h-auto my-auto mt-1 md:mt-3 md:group-hover:scale-[1.2] transition-all"
            />
        </figure>
        <span className="mt-1 md:mt-3 text-font10 tracking-wide md:tracking-wider md:text-sm md:uppercase font-redhatMedium text-secondarytext transition-all">
            {item.name}
        </span>
    </CustomLinkIOS>
);

export default function ShopByCategories({
    items,
    isMobile,
    showTab = true,
}: ShopByCategoriesProps) {
    const dispatch = useDispatch<AppDispatch>();
    const handleShowMenu = () => dispatch(showMenu());
    const validTabs = items.items.filter(tab => tab.items && tab.items.length > 0);

    // ✅ Preload all images after page load
    useEffect(() => {
        const preloadImages = () => {
            const allImages: string[] = [];
            validTabs.forEach((tab) => {
                tab.items.forEach((item) => {
                    const fullSrc = `${s3path}${item.image}`;
                    allImages.push(fullSrc);
                });
            });

            allImages.forEach((src) => {
                const img = new Image();
                img.src = src; // Preloads the image into browser cache
            });
        };

        if (document.readyState === "complete") {
            preloadImages();
        } else {
            window.addEventListener("load", preloadImages);
            return () => window.removeEventListener("load", preloadImages);
        }
    }, [validTabs]);

    if (!validTabs.length) return null;

    return (
        <div className="container-fluid px-0 mx-auto py-0 md:py-6">
            {items.title && (
                <div className=" text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext md:block text-center md:py-5">
                    Explore <h1 className="inline-block">Luxury Furniture</h1> by Categories
                </div>
            )}
            {items.subtitle && (
                <p className="hidden md:block text-center text-secondary700 text-sm mb-4">
                    {items.subtitle}
                </p>
            )}

            {showTab ? (
                <Tabs defaultValue={validTabs[0]?.tabName}>
                    {/* Tab headers */}
                    <div className="relative w-full flex items-center bg-home-gradient-three md:bg-transparent pt-1.5 md:pt-0">
                        <TabsList className="md:bg-white bg-home-gradient-three md:bg-none overflow-x-auto md:mx-auto whitespace-nowrap rounded-none flex justify-start md:justify-center gap-2 scrollbar-hide px-3 py-0 h-10 md:max-w-full max-w-[calc(100%-48px)] md:w-full">
                            {validTabs.map((tab) => (
                                <TabsTrigger
                                    key={tab.tabName}
                                    value={tab.tabName}
                                    className="p-2 md:px-6 md:py-1.5 text-sm border-b-2 border-transparent text-secondarytext tracking-wide font-redhatMedium rounded-none md:border md:border-secondary300 md:rounded-full data-[state=active]:bg-transparent data-[state=active]:text-primaryBg data-[state=active]:border-b-2 data-[state=active]:border-primaryBg data-[state=active]:md:border-b"
                                >
                                    {tab.tabName}
                                </TabsTrigger>
                            ))}
                            <div className="pointer-events-none absolute right-12 top-0 h-full w-5 bg-gradient-to-l from-gray-100 to-transparent md:hidden" />
                        </TabsList>

                        <button
                            onClick={handleShowMenu}
                            className="absolute right-3 md:hidden"
                        >
                            {MoreSvgIcon}
                        </button>
                    </div>

                    {/* Tab content */}
                    {validTabs.map((tab) => (
                        <TabsContent key={tab.tabName} value={tab.tabName} className="mt-0 md:mt-2">
                            {/* Mobile → Carousel */}
                            <Carousel
                                opts={{
                                    dragFree: true,
                                    slidesToScroll: 2,
                                    containScroll: "keepSnaps",
                                }}
                            >
                                <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-6 grid-flow-row gap-x-[5.5rem] md:gap-x-2 gap-y-3 py-4 mx-[10px]">
                                    {tab.items.map((item) => (
                                        <CarouselItem key={item.id} className="p-0 min-w-20">
                                            <CategoryCard item={item} isMobile={isMobile} />
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>

                            {/* Desktop → Grid */}
                            <div className="pt-8 md:px-0 hidden md:flex flex-wrap justify-start gap-y-6">
                                {tab.items.map((item) => (
                                    <div key={item.id} className="basis-1/6 px-2 md:px-1.5">
                                        <CategoryCard item={item} />
                                    </div>
                                ))}
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            ) : (
                <div className="pb-5 md:pb-0 pt-2 md:pt-8 md:px-0">
                    {!isMobile && (
                        <div className="flex flex-wrap justify-start gap-y-6">
                            {validTabs.flatMap(tab =>
                                tab.items.map(item => (
                                    <div
                                        key={item.id}
                                        className="basis-24 md:basis-1/6 px-2 md:px-1.5"
                                    >
                                        <CategoryCard item={item} isMobile={isMobile} />
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {isMobile && (
                        <Carousel
                            opts={{
                                dragFree: true,
                                slidesToScroll: 2,
                                containScroll: "keepSnaps",
                            }}
                        >
                            <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-6 grid-flow-row gap-x-[5.5rem] md:gap-x-2 gap-y-3 py-4 mx-[10px]">
                                {validTabs.flatMap(tab =>
                                    tab.items.map(item => (
                                        <CarouselItem key={item.id} className="p-0 min-w-20">
                                            <CategoryCard item={item} isMobile={isMobile} />
                                        </CarouselItem>
                                    ))
                                )}
                            </CarouselContent>
                        </Carousel>
                    )}
                </div>

            )}
        </div>
    );
}