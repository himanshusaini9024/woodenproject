import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface MarketplaceSelectProps {
    value?: string;
    onChange?: (value: string) => void;
    error?: string;
}

export default function MarketplaceSelect({
    value,
    onChange,
    error,
}: MarketplaceSelectProps) {
    const marketplaces = [
        { value: "AMZ", label: "Amazon" },
        { value: "FKT", label: "Flipkart" },
        // { value: "other", label: "Other" },
    ];

    return (
        <div>
            <p className="mb-2 text-font15 text-secondary600 font-redhatRegular">
                Where did you buy from? <span className="text-red-500">*</span>
            </p>

            <Select value={value} onValueChange={onChange}>
                <SelectTrigger
                    className={`rounded-md border h-12 font-redhatRegular tracking-wide text-secondarytext ${error ? "border-red-500" : "border-secondary400"
                        }`}
                >
                    <SelectValue placeholder="Select a marketplace" />
                </SelectTrigger>
                <SelectContent className="font-redhatRegular text-secondarytext text-sm tracking-wide">
                    <SelectGroup>
                        <SelectLabel className="text-secondarytext font-redhatMedium">
                            Marketplaces
                        </SelectLabel>
                        {marketplaces.map((marketplace) => (
                            <SelectItem
                                key={marketplace.value}
                                value={marketplace.value}
                                className="cursor-pointer"
                            >
                                {marketplace.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            {error && (
                <p className="text-xs text-red-500 mt-1 font-redhatRegular">{error}</p>
            )}
        </div>
    );
}