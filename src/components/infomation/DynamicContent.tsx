import { decodeHTMLEntities } from '@/utils/common';
import { decodeHTML } from 'entities';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import MattressTypes from './MattressBedding/mattress-type';
import ReactDOM from 'react-dom/client';
import MattressVideoSection from './MattressBedding/MattressVideoSection';
// Declare global types for jQuery and window object
declare global {
  interface Window {
    jQuery: JQueryStatic;
    $: JQueryStatic;
    formSubmit?: () => void;
  }
}

export function parseContent(rawContent: string): {
  links: string;
  styles: string;
  script: string;
  html: string;
} {
  const linkRegex = /<link[^>]*>/g;
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/;
  const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/;

  const htmlRegex = /<body[^>]*>([\s\S]*?)<\/body>/i;

  const links = rawContent.match(linkRegex)?.join('') || '';
  const styleMatch = rawContent.match(styleRegex);
  const scriptMatch = rawContent.match(scriptRegex);
  const htmlMatch = rawContent.match(htmlRegex);

  const fullHTML = htmlMatch ? htmlMatch[1] : rawContent;

  const updatedLinks = links.replace(
    /href="css/g,
    'href="https://www.woodenstreet.com/css'
  );

  return {
    links: updatedLinks,
    styles: styleMatch ? styleMatch[1] : '',
    script: scriptMatch ? scriptMatch[1] : '',
    html: fullHTML,
  };
}

/**
 * Processes HTML content by fixing image paths and anchor links.
 */
const processHTMLDescription = (description: string | null) => {
  if (!description) return null;

  const unescapedHTML = description
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');

  const baseURL = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL || '';

  const updatedHTML = unescapedHTML.replace(
    /<img([^>]*?)\s+src="([^"]*?)"([^>]*?)>/g,
    (match, before, src, after) => {
      const loaderImage = '/loader';

      if (src.includes(loaderImage)) {
        const originalSrc = match.match(/data-src="([^"]*?)"/)?.[1];
        if (originalSrc) {
          let toPassImage;
          if (originalSrc.includes('https')) {
            toPassImage = originalSrc;
          } else if (originalSrc.endsWith('.svg')) {
            toPassImage = originalSrc;
          } else {
            toPassImage = `${baseURL}/${originalSrc}`;
          }
          return `<img${before} src="${toPassImage}"${after}>`;
        }
      }
      const fullPath =
        src.endsWith('.svg') || src.includes('.de') ? src : `${baseURL}/${src}`;
      return `<img${before} src="${fullPath}" data-src="${fullPath}"${after}>`;
    }
  );

  const baseAnchorURL = process.env.NEXT_PUBLIC_BASE_URL || '';
  const updatedAnchorHTML = updatedHTML.replace(
    /<a([^>]*?)\s+href="https:\/\/www\.woodenstreet\.com([^"]*?)"/g,
    (match, before, after) => `<a${before} href="${baseAnchorURL}${after}"`
  );

  return updatedAnchorHTML;
};

/**
 * DynamicContent component: Parses and renders dynamic HTML content.
 */
export default function DynamicContent({
  rawContent,
  isMobile
}: {
  rawContent: string;
  isMobile: boolean;
}) {
  const { links, styles, script, html } = parseContent(decodeHTML(rawContent));

  const [jQueryLoaded, setJQueryLoaded] = useState(false);
  const [slickLoaded, setSlickLoaded] = useState(false);

  // Use refs to ensure the scripts are loaded only once
  const jqueryScriptLoaded = useRef(false);
  const slickScriptLoaded = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Load jQuery and Slick only once
      if (!jqueryScriptLoaded.current) {
        const scriptTag = document.createElement('script');
        scriptTag.src = 'https://code.jquery.com/jquery-3.6.0.min.js';
        scriptTag.async = true;
        scriptTag.onload = () => {
          window.jQuery = window.$ = window.jQuery || window.$;
          setJQueryLoaded(true);
        };
        document.body.appendChild(scriptTag);
        jqueryScriptLoaded.current = true;
      }

      if (jQueryLoaded && !slickScriptLoaded.current) {
        const slickScriptTag = document.createElement('script');
        slickScriptTag.src =
          'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js';
        slickScriptTag.async = true;
        slickScriptTag.onload = () => {
          setSlickLoaded(true);
        };
        document.body.appendChild(slickScriptTag);
        slickScriptLoaded.current = true;
      }
    }
  }, [jQueryLoaded, slickLoaded]);

  useEffect(() => {
    if (jQueryLoaded && slickLoaded) {
      // Initialize Slick slider after both jQuery and Slick are loaded
      if (script) {
        try {
          const scriptElement = document.createElement('script');
          scriptElement.textContent = script;
          document.body.appendChild(scriptElement);
        } catch (error) {
          console.error('❌ Error executing script:', error);
        }
      }

      // Initialize Slick carousel only if Slick is available
      if (window.jQuery && window.jQuery.fn.slick) {
        $(document).ready(() => {
          $('.your-slider-class').not('.slick-initialized').slick({
            dots: true,
            arrows: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
          });
        });
      } else {
        console.warn('⚠️ Slick not yet available, retrying...');
      }
    }
  }, [jQueryLoaded, slickLoaded, script]);

  useEffect(() => {
    const mountComponent = (id: string, Component: React.ReactNode) => {
      const target = document.getElementById(id);
      if (target) {
        target.innerHTML = '';
        const root = ReactDOM.createRoot(target);
        root.render(Component);
      }
    };

    mountComponent('MattressTypes', <MattressTypes />);
    mountComponent('MattressVideoSection', <MattressVideoSection />);
  }, [html]);

  const isMobileCommanCss = isMobile
    ? '/css/mobile/common.css'
    : '/css/common.css';

  return (
    <>
      {/* Inject external links */}
      <div dangerouslySetInnerHTML={{ __html: links }} />
      {/* Inject inline styles */}

      <link
        href={`${isMobileCommanCss}`}
        rel="stylesheet"
        type="text/css"
      ></link>
      {styles && <style dangerouslySetInnerHTML={{ __html: styles }} />}

      {/* Render processed HTML content */}
      <div
        dangerouslySetInnerHTML={{
          __html: decodeHTMLEntities(processHTMLDescription(html) || ''),
        }}
      />
      {/* Load jQuery */}
      <Script
        src="https://code.jquery.com/jquery-3.6.0.min.js"
        strategy="lazyOnload"
        onLoad={() => {
          window.jQuery = window.$ = window.jQuery || window.$;
        }}
      />
      {/* Load Slick after jQuery */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js"
        strategy="lazyOnload"
        onLoad={() => console.log('✅ Slick Carousel loaded')}
      />
      {/* Correct way to load CSS files using <link> */}
      {/* <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css"
      /> */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.css"
        strategy="lazyOnload"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.css"
        strategy="lazyOnload"
      />
    </>
  );
}
