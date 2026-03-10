"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import CustomLink from "../CustomLink";
import WsHttpsImage from "../common/WsStaticImage/WsHttpsImage";
import CtaButton from "../homenew/CtaButton";

export default function BlogTrends({ data }: any) {
    if (!data) {
        return null;
    }

    return (
        <section className="w-full py-8 md:py-14 bg-lightgrayColor">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="block md:flex flex-col md:flex-row md:items-center md:justify-between mb-8 text-center md:text-left">
                    <div>
                        <p className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
                            {data?.title}
                        </p>
                        <p className="text-secondary700 font-redhatRegular mt-1 text-sm tracking-wide">
                            {data?.description}
                        </p>
                    </div>
                    {data?.cta?.href && (
                        <CtaButton className="hidden md:flex" href={data?.cta.href} label={data?.cta.label} webengageEvent='Category Grid' />
                    )}
                </div>

                {/* Card Grid */}
                <div className="block md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal">
                    {data?.items?.map((article: any, index: number) => (
                        <CustomLink
                            key={index}
                            href={article.href}
                            className="group inline-block md:block rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-md align-top transition w-4/5 md:w-full mr-3 md:mr-0 mb-2 md:mb-0 whitespace-normal"
                        >
                            <div className="relative overflow-hidden">
                                <WsHttpsImage
                                    src={article.image}
                                    alt={article.alt}
                                    width={600}
                                    height={400}
                                    className="h-full w-full scale-1 group-hover:scale-105 transition-transform duration-500 min-h-44 md:min-h-72"
                                />
                            </div>
                            <div className="p-2 md:p-4 text-center">
                                <p className="text-sm md:text-md font-redhatMedium tracking-wide h-12 text-secodarytext group-hover:text-secondary700 line-clamp-2">
                                    {article.title}
                                </p>
                            </div>
                        </CustomLink>
                    ))}
                </div>

                {data?.cta?.href && (
                    <Link
                        href={data?.cta?.href}
                        className="flex justify-center md:hidden gap-1 font-redhatMedium text-sm tracking-wide text-secondarytext uppercase underline mt-8 mb-5"
                    >
                        {data.cta.label}
                        <ArrowRight className="w-5 h-5 text-secondary700"></ArrowRight>
                    </Link>
                )}
            </div>
        </section>
    );
}
