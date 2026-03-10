import { cn } from "@/lib/utils"
import { Star } from "lucide-react"
import { useState } from "react"

interface RatingProps {
    rating?: number
    maxRating?: number
    size?: "sm" | "md" | "lg"
    variant?: "default" | "yellow" | "orange" | "red"
    showValue?: boolean
    readonly?: boolean
    onRatingChange?: (rating: number) => void
    className?: string
}

export function Rating({
    rating = 0,
    maxRating = 5,
    size = "md",
    variant = "default",
    showValue = false,
    readonly = false,
    onRatingChange,
    className,
}: RatingProps) {
    const [hoverRating, setHoverRating] = useState(0)
    const [currentRating, setCurrentRating] = useState(rating)

    const sizeClasses = {
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
    }

    const variantClasses = {
        default: "fill-[#e37a24] text-primary stroke-none",
        yellow: "fill-yellow-400 text-yellow-400",
        orange: "fill-orange-400 text-orange-400",
        red: "fill-red-400 text-red-400",
    }

    const handleClick = (value: number) => {
        if (readonly) return;
        setCurrentRating(value)
        onRatingChange?.(value)
    };

    const handleMouseEnter = (value: number) => {
        if (readonly) return
        setHoverRating(value)
    };

    const handleMouseLeave = () => {
        if (readonly) return
        setHoverRating(0)
    };

    const displayRating = hoverRating || currentRating

    return (
        <div className={cn("flex items-center gap-1", className)}>
            <div className="flex items-center">
                {Array.from({ length: maxRating }, (_, index) => {
                    const starValue = index + 1
                    const isFilled = starValue <= displayRating
                    const isPartial = starValue === Math.ceil(displayRating) && displayRating % 1 !== 0

                    return (
                        <button
                            key={index}
                            type="button"
                            disabled={readonly}
                            onClick={() => handleClick(starValue)}
                            onMouseEnter={() => handleMouseEnter(starValue)}
                            onMouseLeave={handleMouseLeave}
                            className={cn(
                                "transition-colors duration-150",
                                readonly ? "cursor-default" : "cursor-pointer hover:scale-110",
                                "disabled:cursor-default",
                            )}
                        >
                            <Star
                                className={cn(
                                    sizeClasses[size],
                                    "transition-all duration-150",
                                    isFilled ? variantClasses[variant] : "fill-slate-300 stroke-none",
                                )}
                                style={
                                    isPartial
                                        ? {
                                            background: `linear-gradient(90deg, hsl(var(--primary)) ${(displayRating % 1) * 100
                                                }%, hsl(var(--muted)) ${(displayRating % 1) * 100}%)`,
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }
                                        : undefined
                                }
                            />
                        </button>
                    )
                })}
            </div>
            {showValue && (
                <span className="text-sm text-muted-foreground ml-2">
                    {displayRating.toFixed(1)} / {maxRating}
                </span>
            )}
        </div>
    )
}

const RatingStar: React.FC<RatingProps> = ({ }) => {
    const [userRating, setUserRating] = useState(0)
    return (
        <div className="max-w-4xl mx-auto p-8 space-y-12">

            {/* Basic Examples */}
            <section className="space-y-6">
                <div className="space-y-4 p-6 border rounded-lg">
                    <h3 className="font-medium">Interactive Rating</h3>
                    <Rating rating={userRating} onRatingChange={setUserRating} showValue />
                    <p className="text-sm text-muted-foreground">Click to rate: {userRating}/5</p>
                </div>
            </section>
        </div>
    )
}

export default RatingStar
