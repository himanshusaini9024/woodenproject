import '@google/model-viewer';

declare namespace JSX {
  interface IntrinsicElements {
    'model-viewer': React.DetailedHTMLProps<
      React.HTMLProps<HTMLElement>,
      HTMLElement
    >;
    'amp-youtube': any;
    'amp-video': any;
    'amp-story': any;
    'amp-story-page': any;
    'amp-story-grid-layer': any;
    'amp-story-cta-layer': any;
    'amp-story-bookend': any;
    'amp-img': any;
  }
}
