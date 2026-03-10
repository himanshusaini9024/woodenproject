// src/global.d.ts
import React from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "amp-story": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { [key: string]: any };

      "amp-story-page": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { [key: string]: any };

      "amp-story-grid-layer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        template?: string; // allow AMP-specific "template"
        [key: string]: any;
      };

      "amp-img": React.DetailedHTMLProps<
        React.ImgHTMLAttributes<HTMLImageElement>,
        HTMLImageElement
      > & {
        layout?: string; // allow AMP-specific "layout"
        [key: string]: any;
      };
    }
  }
}
