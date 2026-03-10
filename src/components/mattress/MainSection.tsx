import React, { useState, useEffect } from 'react'
import TextExpand from '../common/TextExpand';
import ProductCard from './ProductCard';

import { Sheet, SheetContent, SheetFooter, SheetTrigger } from "@/components/ui/sheet";
import FilterContent from './FilterContent';

export default function MainSection({ items }: any) {
    const filterTopRef = React.useRef<HTMLDivElement | null>(null);

    const [finalProducts, setFinalProducts] = useState(items?.topSelling || []);
    const [selectedFilters, setSelectedFilters] = useState<any>({});
    const [sheetOpen, setSheetOpen] = useState(false);

    const priceRangeData = items?.topSellingFilters?.price_range || {
        min: 0,
        max: 0
    };
    const [priceRange, setPriceRange] = useState([
        priceRangeData.min,
        priceRangeData.max
    ]);
    const scrollToFilterTop = () => {
        filterTopRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    // const coreProductIds = items?.topSellingFilters?.coreProductIds || [];
    // All family products available for filtering
    const allProducts = items?.allFamilyProducts || items?.topSelling || [];

    // -----------------------------------------
    // HANDLE CHECKBOX FILTER CLICK
    // -----------------------------------------
    const toggleFilter = (groupName: string, product_ids: number[]) => {
        scrollToFilterTop();

        setSelectedFilters((prev: any) => {
            const exists = prev[groupName]?.some((ids: number[]) =>
                JSON.stringify(ids) === JSON.stringify(product_ids)
            );

            if (exists) {
                return {
                    ...prev,
                    [groupName]: prev[groupName].filter(
                        (ids: number[]) => JSON.stringify(ids) !== JSON.stringify(product_ids)
                    ),
                };
            }

            return {
                ...prev,
                [groupName]: prev[groupName]
                    ? [...prev[groupName], product_ids]
                    : [product_ids]
            };
        });
    };

    // -----------------------------------------------------
    // APPLY FILTERS
    // -----------------------------------------------------
    useEffect(() => {
        // Check if any filters are selected
        const hasActiveFilters = Object.values(selectedFilters).some(
            (group: any) => group && group.length > 0
        );

        // Start with appropriate product set
        const productsToFilter = hasActiveFilters ? allProducts : items.topSelling;

        // Apply price filter
        let updatedProducts = productsToFilter.filter((p: any) => {
            const price = p.special_price - (p.flat_off || 0);
            return price >= priceRange[0] && price <= priceRange[1];
        });

        // Apply checkbox filters if any selected
        if (hasActiveFilters) {
            const groupMatches: number[][] = [];

            Object.entries(selectedFilters).forEach(([groupName, filterGroup]: any) => {
                console.log("🚀 ~ MainSection ~ groupName:", groupName);
                if (filterGroup.length > 0) {
                    // Collect all product IDs from selected filters in this group (OR logic)
                    const groupProductIds = new Set<number>();
                    filterGroup.forEach((ids: number[]) => {
                        ids.forEach((id: number) => groupProductIds.add(id));
                    });
                    groupMatches.push(Array.from(groupProductIds));
                }
            });

            // Product must match at least one filter from EACH group (AND logic)
            updatedProducts = updatedProducts.filter((p: any) => {
                return groupMatches.every(groupIds =>
                    groupIds.includes(p.product_id)
                );
            });
        }

        setFinalProducts(updatedProducts);
    }, [selectedFilters, priceRange, items.topSelling, allProducts]);
    const isFilterActive = Object.values(selectedFilters).some(
        (group: any) => group && group.length > 0
    ) || priceRange[0] !== priceRangeData.min || priceRange[1] !== priceRangeData.max;

    if (!items?.topSelling?.length) return null;

    return (
        <div className="border-t border-secondary200 py-8 md:py-12">

            <div ref={filterTopRef} className="container-fluid">
                <h1 className="font-redhatMedium tracking-wide text-secondarytext text-xl md:text-3xl pb-1 text-center">
                    {items?.description?.title}
                </h1>

                <TextExpand
                    content={items?.description?.desc}
                    isHtml={true}
                    hasSymbols={false}
                    className="text-secondary600 text-sm text-center mx-auto mb-5"
                />

                {/* MOBILE FLOATING SORT + FILTER BAR */}
                <div className="md:hidden fixed bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-50">
                    <div className="block px-6 py-3 text-center">

                        {/* 🔹 SORT BUTTON */}
                        {/* <button className="flex items-center gap-2 text-secondary600 text-base">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M3 6h18M6 12h12M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            Sort
                        </button> */}

                        {/* Divider */}
                        {/* <div className="h-6 w-px bg-gray-300"></div> */}

                        {/* 🔹 FILTER BUTTON (opens Sheet) */}
                        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                            <SheetTrigger asChild>
                                <button
                                    onClick={() => setSheetOpen(true)}
                                    className="relative flex items-center mx-auto gap-2 justify-center text-secondary600 text-base"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M4 4h16l-6 8v5l-4 3v-8L4 4z"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    Filter

                                    {isFilterActive && (
                                        <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-penguinColorMain"></span>
                                    )}
                                </button>
                            </SheetTrigger>

                            <SheetContent
                                side="bottom"
                                className="h-[90vh] overflow-y-auto rounded-t-2xl p-4 mb-5"
                            >
                                {/* <SheetHeader>
                                    <SheetTitle className="font-redhatMedium text-lg">Filters</SheetTitle>
                                </SheetHeader> */}

                                <FilterContent
                                    selectedFilters={selectedFilters}
                                    setSelectedFilters={setSelectedFilters}
                                    priceRange={priceRange}
                                    setPriceRange={setPriceRange}
                                    items={items}
                                    toggleFilter={toggleFilter}
                                    onClose={() => setSheetOpen(false)}
                                />
                                <SheetFooter className='bottom-0 fixed w-full p-3 bg-white left-0 right-0 border-t m-0'>
                                    <div className="flex justify-between items-center" >
                                        <p
                                            className="font-redhatMedium text-sm tracking-wide text-white py-1 px-2 rounded-sm bg-penguinColorMain"
                                            onClick={() => setSheetOpen(false)}
                                        >
                                            Apply All
                                        </p>

                                        <p
                                            onClick={() => {
                                                setSelectedFilters({});
                                                setPriceRange([
                                                    items?.topSellingFilters?.price_range.min,
                                                    items?.topSellingFilters?.price_range.max
                                                ]);
                                                setSheetOpen(false);  // CLOSE SHEET AFTER CLEAR
                                            }}
                                            className="text-sm cursor-pointer text-penguinColor rounded tracking-wide font-redhatRegular"
                                        >
                                            Clear All
                                        </p>

                                    </div>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>


            </div>
            <div className='bg-lightgrayColor md:py-6'>
                <div className='container-fluid'>
                    <div className="flex justify-between items-start gap-3">

                        {/* LEFT SIDEBAR */}
                        <aside className="hidden md:block w-full md:w-1/4 p-4 border bg-white border-secondary200 rounded-lg h-fit sticky top-4">
                            <FilterContent
                                selectedFilters={selectedFilters}
                                setSelectedFilters={setSelectedFilters}
                                priceRange={priceRange}
                                setPriceRange={setPriceRange}
                                items={items}
                                toggleFilter={toggleFilter}
                            />
                        </aside>


                        {/* PRODUCT LIST */}
                        <main className="w-full md:w-3/4">
                            {finalProducts.length > 0 ? (
                                <ProductCard topSelling={finalProducts} whatsappLink={items?.whatsappLink} />
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-500 text-lg">No products match your selected filters</p>
                                    <button
                                        onClick={() => {
                                            setSelectedFilters({});
                                            setPriceRange([
                                                items?.topSellingFilters?.price_range.min,
                                                items?.topSellingFilters?.price_range.max
                                            ]);
                                        }}
                                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                    >
                                        Clear All Filters
                                    </button>
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
}