"use client";

import React, { useState, useMemo } from "react";
import MainSection from "./MainSection";
import TextExpand from "../common/TextExpand";

export default function MattressListing({ items }: any) {
    const { topSellingFilters, topSelling } = items;

    // --------------------------
    // 1) ATTACH FILTERS TO EACH PRODUCT
    // --------------------------
    const productWithFilters = topSelling.map((p: any) => {
        const productFilters: any = {};

        Object.entries(topSellingFilters.groups).forEach(([groupName, groupItems]: any) => {
            const matchedLabels = groupItems
                .filter((g: any) => g.product_ids.includes(p.product_id))
                .map((g: any) => g.label);

            if (matchedLabels.length > 0) {
                productFilters[groupName] = matchedLabels;
            }
        });

        return {
            ...p,
            filters: productFilters,
        };
    });

    // ------------------------------
    // 2) STATE
    // ------------------------------
    const [selectedFilters, setSelectedFilters] = useState<any>({});
    const [priceRange, setPriceRange] = useState([
        topSellingFilters.price_range.min,
        topSellingFilters.price_range.max
    ]);

    // ------------------------------
    // 3) TOGGLE CHECKBOX FILTER
    // ------------------------------
    const toggleFilter = (group: string, label: string) => {
        setSelectedFilters((prev: any) => {
            const current = prev[group] || [];
            return {
                ...prev,
                [group]: current.includes(label)
                    ? current.filter((v: any) => v !== label)
                    : [...current, label]
            };
        });
    };

    // ------------------------------
    // 4) FILTER PRODUCTS
    // ------------------------------
    const filteredProducts = useMemo(() => {
        let filtered = productWithFilters;

        // Price Filter
        filtered = filtered.filter((p: any) => {
            const eff = Number(p.special_price) || Number(p.price);
            return eff >= priceRange[0] && eff <= priceRange[1];
        });

        // Other selected filters
        Object.entries(selectedFilters).forEach(([group, values]: any) => {
            if (values.length === 0) return;

            filtered = filtered.filter((p: any) =>
                values.some((val: string) => p.filters?.[group]?.includes(val))
            );
        });

        return filtered;
    }, [selectedFilters, priceRange]);

    // ------------------------------
    // 5) UI
    // ------------------------------
    return (
        <div className="container-fluid py-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                {/* LEFT FILTER SIDEBAR */}
                <aside className="md:col-span-3 p-4 border border-secondary200 rounded-lg h-fit sticky top-4">

                    {/* PRICE RANGE */}
                    <div className="mb-6">
                        <h3 className="font-redhatMedium text-lg text-penguinColor">
                            Price Range
                        </h3>

                        <div className="mt-4">
                            <input
                                type="range"
                                min={topSellingFilters.price_range.min}
                                max={topSellingFilters.price_range.max}
                                value={priceRange[1]}
                                onChange={(e) =>
                                    setPriceRange([priceRange[0], Number(e.target.value)])
                                }
                                className="w-full"
                            />

                            <p className="text-sm text-secondary600 mt-1">
                                ₹{priceRange[0]} - ₹{priceRange[1]}
                            </p>
                        </div>
                    </div>

                    {/* FILTER GROUPS */}
                    {Object.entries(topSellingFilters.groups).map(([groupName, groupItems]: any) => (
                        <div key={groupName} className="mb-6">
                            <h3 className="font-redhatMedium text-lg text-penguinColor capitalize">
                                {groupName}
                            </h3>

                            <div className="mt-3 space-y-2 max-h-52 overflow-y-auto pr-2">
                                {groupItems.map((opt: any, i: number) => (
                                    <label key={i} className="flex items-center gap-2 text-sm">
                                        <input
                                            type="checkbox"
                                            checked={selectedFilters[groupName]?.includes(opt.label) || false}
                                            onChange={() => toggleFilter(groupName, opt.label)}
                                            className="cursor-pointer"
                                        />

                                        <span className="text-secondary600">
                                            {opt.label} ({opt.count})
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </aside>

                {/* RIGHT PRODUCT GRID */}
                <main className="md:col-span-9">
                    <div className="border-b border-secondary200 py-8 md:py-14">
                        <div className="container-fluid">
                            <h1 className="font-redhatMedium text-secondarytext text-xl md:text-4xl pb-1 text-center">
                                {items?.description?.title}
                            </h1>

                            <TextExpand
                                content={items?.description?.long || ""}
                                isHtml={true}
                                hasSymbols={false}
                                className="text-secondary600 text-sm font-redhatRegular text-center mx-auto md:w-full mb-5"
                            />

                            {/* PASS FILTERED PRODUCTS */}
                            <MainSection
                                topSelling={filteredProducts}
                                whatsappLink={items?.whatsappLink}
                            />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
