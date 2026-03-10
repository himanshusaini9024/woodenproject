"use client"

import React, { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"
import WsStaticImage from "@/components/common/WsStaticImage"
import CustomLink from "@/components/CustomLink"

type Slide = {
  id: number
  thumb: string
  alt: string
  videoUrl: string
}

const slides: Slide[] = [
  {
    "id": 1,
    "thumb": "/images/customer/happy-cust1.png",
    "alt": "Happy customer 1 enjoying their new furniture",
    "videoUrl": "https://www.youtube.com/embed/5VSS9dXwBD4?si=3QkbpOtxeSP_17Si"
  },
  {
    "id": 2,
    "thumb": "/images/customer/happy-cust2.png",
    "alt": "Happy customer 2 review",
    "videoUrl": "https://www.youtube.com/embed/ccWVM4tbvfU?si=GRbaegDN6x-eHzty"
  },
  {
    "id": 3,
    "thumb": "/images/customer/happy-cust3.png",
    "alt": "Happy customer 3 testimonial",
    "videoUrl": "https://www.youtube.com/embed/ete1jgfVTmE?si=YLOJgZnDvOy6eu0H"
  },
  {
    "id": 4,
    "thumb": "/images/customer/happy-cust4.jpg",
    "alt": "Customer 4 sharing their experience",
    "videoUrl": "https://www.youtube.com/embed/GuKZrfe1oQQ?si=Mwt5s1Hl2HC7nWZ-"
  },
  {
    "id": 5,
    "thumb": "/images/customer/happy-cust5.jpg",
    "alt": "Customer 5 testimonial",
    "videoUrl": "https://www.youtube.com/embed/kouTrG-O1fM?si=Zzqa3gxg5M1izBb1"
  },
  {
    "id": 6,
    "thumb": "/images/customer/happy-cust6.jpg",
    "alt": "Customer 6 happy review",
    "videoUrl": "https://www.youtube.com/embed/1PWHrNARYM8?si=i8N8M35EzGOhhVk1"
  },
  {
    "id": 7,
    "thumb": "/images/customer/happy-cust7.jpg",
    "alt": "Customer 7 furniture setup",
    "videoUrl": "https://www.youtube.com/embed/dE01r_yKeEU?si=EaDMqTkZbJ65g5OZ"
  },
  {
    "id": 8,
    "thumb": "/images/customer/happy-cust8.jpg",
    "alt": "Customer 8 talking about WoodenStreet",
    "videoUrl": "https://www.youtube.com/embed/-knAR4YgT1A?si=XHB2O_RPn0-1cJyD"
  },
  {
    "id": 9,
    "thumb": "/images/customer/happy-cust9.jpg",
    "alt": "Customer 9 experience story",
    "videoUrl": "https://www.youtube.com/embed/Ur09zJIbLXA?si=UmY7skHTuapxq93X"
  }
];


function VideoCard({
  slide,
  onOpen,
  className,
}: {
  slide: Slide
  onOpen: (url: string) => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(slide.videoUrl)}
      className={cn(
        "group relative block w-full overflow-hidden rounded-lg border bg-card transition",
        "focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-label={`Play video: ${slide.alt}`}
    >

      <AspectRatio ratio={16 / 9}>
        <WsStaticImage
          src={slide.thumb}
          alt={slide.alt}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 33vw"
          className="object-cover"
          priority={slide.id <= 2}
        />
      </AspectRatio>
      <div className="pointer-events-none absolute inset-0 grid place-items-center bg-foreground/0 transition group-hover:bg-foreground/10">
        <span className="inline-flex items-center gap-2 rounded-full px-2 py-2 bg-white/70 shadow">
          <Play className="size-6 text-primaryBg" />
        </span>
      </div>
      <span className="sr-only">Play video</span>
    </button>
  )
}

export default function HappyCustomer() {
  const [open, setOpen] = React.useState(false)
  const [activeUrl, setActiveUrl] = React.useState<string | null>(null)

  const handleOpen = (url: string) => {
    setActiveUrl(url)
    setOpen(true)
  }

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setOpen(false)
      // Clear the video so it stops when dialog closes
      setTimeout(() => setActiveUrl(null), 150)
    } else {
      setOpen(true)
    }
  }

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  // Example handlers, adjust depending on carousel library
  const handleSelect = (carousel: any) => {
    setCanScrollPrev(!carousel.canScrollPrev());
    setCanScrollNext(!carousel.canScrollNext());
  };
  return (
    <section className="py-12 md:py-16" role="region" aria-labelledby="happy-customers-heading">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 md:mb-10">
          {/* Title */}
          <div className="text-center mb-5 md:mb-14 pt-5 md:pt-0">
            <h1 className="text-lg tracking-wide md:text-3xl font-redhatMedium text-primaryBg uppercase">
              Happy Customers, Happy Us
            </h1>
            <p className="text-sm md:text-font15 text-secondarytext md:mt-1 font-redhatRegular tracking-wide">
              Happy customers are one of those four pillars that help in building the brand. We feel contented when homes
              of the people get furnished with our furniture. Here we have the happy words and experience of Woodenstreet
              reviews from our happy customers, showing the love which we delivered them in the form of furniture. Have a
              glance at the{" "}
              <CustomLink
                href="/what-is-your-experience-with-wooden-street"
                className="text-primary800"
              >
                Wooden Street reviews
              </CustomLink>{" "}
              of our customers.
            </p>
            <p className="border-b w-40 mx-auto pt-3 md:pt-5" />
          </div>
        </div>

        <Carousel opts={{ align: "start", loop: false }} className="relative" onSelect={handleSelect}>
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem
                key={slide.id}
                className={cn(
                  // show 1 on small, ~2 on md, ~3 on lg
                  "basis-[85%] md:basis-1/2 lg:basis-1/3",
                )}
              >
                <VideoCard slide={slide} onOpen={handleOpen} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            className={cn(
              "-left-2 md:-left-4 rounded-full w-8 h-8 flex items-center justify-center",
              canScrollPrev ? "bg-white text-gray-800 shadow-md" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            )}
          >
            &lt;
          </CarouselPrevious>

          {/* Next Button */}
          <CarouselNext
            className={cn(
              "-right-2 md:-right-4 rounded-full w-8 h-8 flex items-center justify-center",
              canScrollNext ? "bg-white text-gray-800 shadow-md" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            )}
          >
            &gt;
          </CarouselNext>
        </Carousel>
      </div>

      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-4xl border-0 p-0 overflow-hidden">
          <div className="bg-background">
            <AspectRatio ratio={16 / 9}>
              {activeUrl ? (
                <iframe
                  key={activeUrl || "video"}
                  className="size-full"
                  src={activeUrl}
                  title="Customer video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : null}
            </AspectRatio>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
