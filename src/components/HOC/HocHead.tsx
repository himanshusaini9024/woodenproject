import Head from 'next/head';
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { generateOnlineStore } from '@/utils/schema';
import { decodeHTMLEntities } from '@/utils/common';
import striptags from 'striptags';
import he from 'he';
import { initializeGoogleAds, initializeGoogleAnalytics } from '@/utils/anylitics';

interface Props {
  children?: React.ReactNode;
  seo?: any;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const HocHead: React.FC<Props> = ({ children, seo = {} }) => {
  const router = useRouter();
  const cleanUrl = router.asPath.split('?')[0];
  const canonicalURL = `${baseUrl}${cleanUrl}`;
  const jsonLdData = generateOnlineStore();
  const imageBaseS3Url = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;
  const meta = seo.meta;

  const defaultMeta = {
    image: meta?.image ?? `${imageBaseS3Url}/images/cover.gif`,
    keyword: meta?.keyword?.trim() ?? 'furniture online, wooden furniture, furniture India, solid wood furniture, buy furniture in India, buy wooden furniture online, customized furniture in India, shop furniture in India, online furniture for home',
    description: meta?.description?.trim() ?? 'Woodenstreet - #1 online furniture store in India. Explore & shop exclusive office & home furniture online at the best prices on our website. FREE shipping, No cost EMI',
    title: meta?.title?.trim() ?? 'Furniture @upto 40% OFF | Online Furniture Store in India Wooden Street',
    robots: meta?.robots && meta?.robots.trim() !== '' ? meta?.robots : 'INDEX, FOLLOW',
  };

  const rules: any = process.env.NEXT_PUBLIC_APP_MODE === 'production';
  const cleanDescription = striptags(he.decode(defaultMeta?.description || ''));
  const cleanTitle = striptags(he.decode(defaultMeta?.title || ''));

  useEffect(() => {
    initializeGoogleAds();
    initializeGoogleAnalytics();
  }, []);

  return (
    <>
      <Head>
        <meta charSet="UTF-8" key="charset" />
        <meta name="Language" content="English" key="language" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#435471" key="theme-color" />
        <meta name="format-detection" content="telephone=no" key="format-detection" />
        <meta name="msapplication-tap-highlight" content="no" key="msapplication-tap-highlight" />

        <meta name="twitter:image" content={defaultMeta?.image} key="twitter:image" />
        <meta name="author" content={process.env.NEXT_PUBLIC_BASE_URL} key="author" />

        <meta name="SKYPE_TOOLBAR" content="SKYPE_TOOLBAR_PARSER_COMPATIBLE" key="skype" />
        <meta httpEquiv="x-dns-prefetch-control" content="on" key="dns-prefetch" />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="twitter:card" content="summary_large_image" key="twitter:card" />

        <meta property="og:site" content={process.env.NEXT_PUBLIC_BASE_URL} key="og:site" />
        <meta property="og:url" content={canonicalURL} key="og:url" />
        <meta property="og:title" content={cleanTitle} key="og:title" />
        <meta property="og:description" content={cleanDescription} key="og:description" />
        <meta property="og:image" content={defaultMeta?.image} key="og:image" />
        <meta property="twitter:title" content={cleanTitle} key="twitter:title" />
        <meta property="twitter:description" content={cleanDescription} key="twitter:description" />

        <link rel="canonical" href={decodeHTMLEntities(canonicalURL)} key="canonical" />
        <link rel="apple-touch-icon" sizes="60x60" href={`/apple-touch-icon.png`} key="apple-touch-icon" />
        <link rel="icon" type="image/png" sizes="32x32" href={`/favicon-32x32.png`} key="favicon-32" />
        <link rel="icon" type="image/png" sizes="16x16" href={`/favicon-16x16.png`} key="favicon-16" />

        <title key="title">{cleanTitle}</title>
        <meta name="keywords" content={decodeHTMLEntities(defaultMeta?.keyword)} key="keywords" />
        <meta name="description" content={cleanDescription} key="description" />
        <meta name="ROBOTS" content={rules ? defaultMeta?.robots : 'NOINDEX, NOFOLLOW'} key="robots" />

        <meta name="msvalidate.01" content="8E3B5B275F99812824D4631F6500648E" />
        {children ? children : <></>}

      </Head>

      {!cleanUrl.includes('/product/') && (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdData }} />)}
    </>
  );
};

export default HocHead;