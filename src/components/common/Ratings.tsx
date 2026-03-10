import React from "react";
import { scrollToSection } from "@/utils/common";
import { starEmptySvg, starHalfSvg, starSvg } from "../CommonSvg";

type RatingsProps = {
  star: number;
  rating?: number;
  className?: string;
};

export default function Ratings({ star, rating, className }: RatingsProps) {
  const cappedStar = Math.min(star, 5);
  const fullStars = Math.floor(cappedStar);
  const hasHalfStar = star % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={`flex items-center gap-1 text-primaryBg text-base ${className}`}>
      <p
        className="flex items-center space-x-1 cursor-pointer"
        onClick={() => scrollToSection("reviewViewerDiv")}
      >
        <span className="flex" title={`Star ${star}`}>
          {/* full stars */}
          {Array.from({ length: fullStars }, (_, idx) => (
            <span key={`full-${idx}`}>{starSvg}</span>
          ))}

          {/* half star */}
          {hasHalfStar && <span key="half">{starHalfSvg}</span>}

          {/* empty stars */}
          {Array.from({ length: emptyStars }, (_, idx) => (
            <span key={`empty-${idx}`}>{starEmptySvg}</span>
          ))}
        </span>
        {rating && rating > 0 && (
          <span className="text-secondary600 text-sm font-pangramregular ml-2 font-normal">
            ({rating})
          </span>
        )}
      </p>
    </div>
  );
}
