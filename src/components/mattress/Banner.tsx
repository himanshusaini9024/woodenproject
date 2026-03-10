import React from "react";
import { useMediaQuery } from "@react-hook/media-query";
// import LazyVideo from "../LazyVideo";
// import CustomLink from "../CustomLink";
import WsImage from "../common/WsImage";

export default function Banner() {
  const isMobile = useMediaQuery("(max-width: 767px)");

  const bannerData = {
    desktop: {
      src: "data/ws-nextjs/mattress-new/banner-web.jpg",
      alt: "Mattress Banner",
      href: "/mattress",
    },
    mobile: {
      src: "data/ws-nextjs/mattress-new/banner-m1.jpg",
      alt: "Mattress Mobile Banner",
      href: "/mattress",
    },
  };

  const data = isMobile ? bannerData.mobile : bannerData.desktop;

  return (
    <div className="container-fluid px-sm-0">
      <div className="overflow-hidden w-auto md:w-full h-[460px] md:h-[520px] ">
      <WsImage
          src={data.src}
          alt={data.alt}
          width={1200}
          height={600}
          className="w-full h-full object-cover"
          priority
        />
      </div>
    </div>
  );
}
