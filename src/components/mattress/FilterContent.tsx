import React from "react";

export default function FilterContent({
    selectedFilters,
    setSelectedFilters,
    priceRange,
    setPriceRange,
    items,
    toggleFilter,
    onClose
}: any) {

    const priceMin = items?.topSellingFilters?.price_range.min;
    const priceMax = items?.topSellingFilters?.price_range.max;

    return (
        <div>

            {/* PRICE RANGE */}
            <div className="mb-6">
                <div className="flex justify-between items-center">
                    <p className="font-redhatMedium text-base tracking-wide text-penguinColorMain">
                        Filters
                    </p>

                    {(Object.keys(selectedFilters).length > 0 ||
                        priceRange[0] !== priceMin ||
                        priceRange[1] !== priceMax) && (
                            <p
                                onClick={() => {
                                    setSelectedFilters({});
                                    setPriceRange([priceMin, priceMax]);
                                    if (onClose) onClose();
                                }}
                                className="hidden md:block text-font13 cursor-pointer text-penguinColor rounded tracking-wide font-redhatRegular"
                            >
                                Clear All
                            </p>
                        )}
                </div>

                <input
                    type="range"
                    min={priceMin}
                    max={priceMax}
                    value={priceRange[1]}
                    onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full mt-4"
                />

                <p className="text-sm mt-1 text-penguinColorMain font-redhatRegular tracking-wide border-b border-secondary200 pb-5">
                    ₹{priceRange[0]} - ₹{priceRange[1]}
                </p>
            </div>

            {/* FILTER GROUPS */}
            {Object.entries(items?.topSellingFilters?.groups || {}).map(
                ([groupName, groupData]) => (
                    <div
                        key={groupName}
                        className="mb-5 border-b border-secondary200 pb-5"
                    >
                        <p className="text-lg capitalize text-penguinColorMain font-redhatMedium tracking-wide">
                            {groupData.display_group_name}
                        </p>

                        <div className="mt-3 space-y-2 max-h-52 overflow-y-auto pr-2">
                            {groupData.items.map((opt, i) => (
                                <label
                                    key={i}
                                    className="flex items-center gap-2 cursor-pointer mb-3"
                                >
                                    <input
                                        type="checkbox"
                                        className="cursor-pointer"
                                        checked={
                                            selectedFilters[groupName]?.some(
                                                (ids) =>
                                                    JSON.stringify(ids) === JSON.stringify(opt.product_ids)
                                            ) || false
                                        }
                                        onChange={() => toggleFilter(groupName, opt.product_ids)}
                                    />

                                    <span className="text-sm text-secondary600 tracking-wide font-redhatRegular hover:text-secondarytext">
                                        {opt.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                )
            )}
        </div>
    );
}
