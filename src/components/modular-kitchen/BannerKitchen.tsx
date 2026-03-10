"use client";

import React from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { parseHtml } from "@/utils/common";
import { Button } from "@/components/ui/button";
import { setConsultationModalState } from "@/store/modal/consultationModalSlice";
import { usePathname } from "next/navigation";

interface BannerProps {
  modalVisible?: boolean;
  handleModal?: () => void;
  data: any;
  slug?: any;
  title?: any;
}

const Banner: React.FC<BannerProps> = ({ data, title }) => {
  const dispatch = useDispatch<AppDispatch>();
  const pathname = usePathname() || "";
  const bannerData = data ? data[0] : {};

  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;


  // fallback defaults (you already had these)
  const defaultDesktop = `${s3path}${bannerData.bannerDesktop ||
    bannerData.desktopBanner ||
    "data/ws-nextjs/kitchen-design/modular-kitchen-designs-banner.jpg"
    }`;

  const defaultMobile = `${s3path}${bannerData.bannerMobile ||
    bannerData.mobileBanner ||
    "data/ws-nextjs/kitchen-design/modular-kitchen-designs-m.jpg"
    }`;


  const map: Record<string, { desktop: string; mobile: string }> = {

    "l-shape-modular-kitchen-design": {
      desktop: `${s3path}data/ws-nextjs/kitchen-design/lshape-banner.jpg`,
      mobile: `${s3path}data/ws-nextjs/kitchen-design/lshape-banner-m.jpg`,
    },
    "u-shape-modular-kitchen-design": {
      desktop: `${s3path}data/ws-nextjs/kitchen-design/ushape-banner.jpg`,
      mobile: `${s3path}data/ws-nextjs/kitchen-design/ushape-m.jpg`,
    },
    "kitchen-island-design": {
      desktop: `${s3path}data/ws-nextjs/kitchen-design/island-banner.jpg`,
      mobile: `${s3path}data/ws-nextjs/kitchen-design/island-m.jpg`,
    },
    "parallel-modular-kitchen-design": {
      desktop: `${s3path}data/ws-nextjs/kitchen-design/parallel-banner.jpg?v=3`,
      mobile: `${s3path}data/ws-nextjs/kitchen-design/parallel-m.jpg?v=3`,
    },
    "straight-modular-kitchen": {
      desktop: `${s3path}data/ws-nextjs/kitchen-design/straight-banner.jpg`,
      mobile: `${s3path}data/ws-nextjs/kitchen-design/straight-banner-m.jpg`,
    },
  };


  const matchedKey = Object.keys(map).find((key) =>
    pathname.includes(key)
  );
  // final banner variables used by CSS variables below
  const finalDesktop = matchedKey ? map[matchedKey].desktop : defaultDesktop;
  const finalMobile = matchedKey ? map[matchedKey].mobile : defaultMobile;

  return (
    <>
      <section
        className="banner-section w-full h-80 md:h-[550px] bg-cover bg-center bg-no-repeat pt-10 pb-3 md:pt-60 md:pb-10 relative"
        style={
          {
            // set CSS vars used by the style tag below
            "--mobile-bg": `url(${finalMobile})`,
            "--desktop-bg": `url(${finalDesktop})`,
          } as React.CSSProperties
        }
      >
        <div className="text-center mb-5 absolute left-0 bottom-4 md:bottom-10 right-0">
          <h1 className="text-xl md:text-4xl font-redhatMedium text-white tracking-wide">
            {parseHtml(title) || parseHtml(bannerData?.title)}
          </h1>

          <p className="text-white text-sm md:text-lg font-redhatRegular tracking-wide">
            {bannerData?.lable || bannerData?.label || "for your home"}
          </p>

          <Button
            onClick={() =>
              dispatch(
                setConsultationModalState({
                  sourceId: 80,
                  notes: "Lead from CTA Label: Get Started",
                })
              )
            }
            className="mt-5 bg-primaryBg text-white text-sm md:text-font15 px-6 py-2 rounded-full hover:bg-primary700 font-redhatMedium tracking-wide"
          >
            Talk To A Designer
          </Button>
        </div>
      </section>

      <style jsx>{`
        .banner-section {
          background-image: var(--mobile-bg) !important;
        }
        @media (min-width: 768px) {
          .banner-section {
            background-image: var(--desktop-bg) !important;
          }
        }
      `}</style>
    </>
  );
};

export default Banner;
