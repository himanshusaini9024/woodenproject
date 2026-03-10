// import HocHead from '@/components/HOC/HocHead';
import Fonts from '@/styles/Fonts';
import { Head, Html, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap" as="font" rel="preload" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari&display=swap" rel="preload" as="font" />
        <link href="https://fonts.googleapis.com/css2?family=Vidaloka&display=swap" rel="preload" as="font" />
        <link href="https://fonts.googleapis.com/css2?family=Rozha+One&display=swap" rel="preload" as="font" />
        <link href="https://fonts.googleapis.com/css2?family=Mukta&display=swap" rel="preload" as="font" />
        <link href="https://fonts.googleapis.com/css2?family=Annapurna+SIL:wght@400;700&family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet"></link>
        <link href="/css/font-awesome.min.css" rel="stylesheet" />
        <link key="pangram-medium" href="/fonts/pangram/pangram-medium-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link key="pangram-regular" href="/fonts/pangram/pangram-regular-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link key="abhay-libre-regular" href="/fonts/abhayalibre-bold-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link key="abhay-libre-medium" href="/fonts/abhayalibre-medium-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link key="red-hat-display" href="/fonts/redhatdisplay-variablefont_wght-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link key="roboto-regular" href="/fonts/roboto-regular-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />

    
        <Fonts />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
