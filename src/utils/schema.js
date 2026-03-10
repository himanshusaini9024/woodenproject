import he from 'he';
import striptags from 'striptags';
import { decodeHTMLEntities } from './common';

export const generateProductSchemaNew = (product, metaDesc, review) => {
  // const proDesc = product?.description
  //   ? decodeHTMLEntities(product.description).replace(
  //     /<p>|<\/p>|<strong>|<\/strong>|[^a-zA-Z0-9_ %\[\]\.\(\)%&-]/g,
  //     ' '
  //   )
  //   : '';
  const desc = he.decode(product?.description) || metaDesc;
  const clearDesc = striptags(he.decode(desc || '')).replace(/\s+/g, ' ').trim();
  const available =
    product?.quantity > 0
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';
  const rating =
    product?.star === 0 || product?.star === '' ? 5 : product?.star;
  const count =
    product.rating === 0 || product.rating === '' ? 1 : product.rating;

  const images = (product.images || [])
    .filter((item) => item && item.image)
    .map((item) => item.image);
  const currentYear = new Date().getFullYear();
  const priceValidUntil = `${currentYear}-12-31`;
  const schemaReviews = review.map((review) => ({
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.author,
    },
    datePublished: review.date_added ? review?.date_added?.split('T')[0] : new Date().toISOString().split('T')[0],
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating > 0 ? review.rating : 4,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: review.text || "Works as expected, satisfied with the purchase.",
    "name": "Nice product",
  }));

  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product?.name,
    image: images,
    description: clearDesc,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    sku: product.sku,
    offers: {
      '@type': 'Offer',
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/product/${product.url}`,
      priceValidUntil: priceValidUntil,
      priceSpecification: [
        {
          '@type': 'UnitPriceSpecification',
          price: parseInt(product.special_price),
          priceCurrency: 'INR',
        },
        {
          '@type': 'UnitPriceSpecification',
          priceType: 'https://schema.org/ListPrice',
          price: parseInt(product.price),
          priceCurrency: 'INR',
        },
      ],
      availability: available,
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: 0.0,
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 7,
            maxValue: 25,
            unitCode: 'd',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 7,
            maxValue: 25,
            unitCode: 'd',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: ['IN'],
        returnPolicyCountry: 'IN',
        returnPolicyCategory: 'MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 3,
        returnMethod: 'ReturnByMail',
        returnFees: 'FreeReturn',
        refundType: 'FullRefund',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: count,
    },
    ...(schemaReviews.length > 0 && { review: schemaReviews }),
  };

  return JSON.stringify(schemaData, null, 2);
};
export const generateProductSchema = (product, metaDesc) => {
  const proDesc = product?.description
    ? decodeHTMLEntities(product.description).replace(
      /<p>|<\/p>|<strong>|<\/strong>|[^a-zA-Z0-9_ %\[\]\.\(\)%&-]/g,
      ' '
    )
    : '';
  const desc = proDesc || metaDesc;
  const clearDesc = striptags(he.decode(desc));
  const available =
    product?.quantity > 0
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';
  const rating =
    product?.star === 0 || product?.star === '' ? 5 : product?.star;
  const count =
    product.rating === 0 || product.rating === '' ? 1 : product.rating;

  const images = product.images.map((item) => item.image);

  const currentYear = new Date().getFullYear();
  const priceValidUntil = `${currentYear}-12-31`;
  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product?.name,
    image: images,
    description: clearDesc,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    sku: product.sku,
    offers: {
      '@type': 'Offer',
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/product/${product.url}`,
      priceValidUntil: priceValidUntil,
      priceSpecification: [
        {
          '@type': 'UnitPriceSpecification',
          price: parseInt(product.special_price),
          priceCurrency: 'INR',
        },
        {
          '@type': 'UnitPriceSpecification',
          priceType: 'https://schema.org/ListPrice',
          price: parseInt(product.price),
          priceCurrency: 'INR',
        },
      ],
      availability: available,
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: parseInt(product.special_price),
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating,
      bestRating: '5',
      worstRating: '1',
      ratingCount: count,
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: ['IN'],
      returnPolicyCountry: 'IN',
      returnPolicyCategory: 'MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 3,
      returnMethod: 'ReturnByMail',
      returnFees: 'FreeReturn',
      refundType: 'FullRefund',
    },
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateProductSchemaReview = (product, metaDesc, reviews) => {
  const proDesc = product?.description
    ? decodeHTMLEntities(product.description).replace(
      /<p>|<\/p>|<strong>|<\/strong>|[^a-zA-Z0-9_ %\[\]\.\(\)%&-]/g,
      ' '
    )
    : '';
  const desc = proDesc || metaDesc;
  const clearDesc = striptags(he.decode(desc));
  const rating =
    product?.star === 0 || product?.star === '' ? 5 : product?.star;
  const count =
    product.rating === 0 || product.rating === '' ? 1 : product.rating;

  const schemaReviews = reviews.map((review) => ({
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.author,
    },
    datePublished: review.date_added.split('T')[0],
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: review.text,
  }));

  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'Product',
      name: product?.name,
      sku: product.sku,
      image: [
        `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${product.image}`,
      ],
      description: clearDesc,
      brand: {
        '@type': 'Brand',
        name: product.brand,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: rating,
        bestRating: '5',
        worstRating: '1',
        ratingCount: count,
        reviewCount: schemaReviews.length,
      },
      review: schemaReviews,
    },
  };

  return JSON.stringify(schemaData, null, 2);
};
export const generateFaqSchema = (faq) => {
  if (!Array.isArray(faq) || faq.length === 0) {
    return null;
  }
  const faqSchema = faq.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: decodeHTMLEntities(faq.answer),
    },
  }));

  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    mainEntity: faqSchema,
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateListItemSchema = (data) => {
  const itemListElement = data?.map((cat, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: cat.name,
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/product/${cat.url}`,
  }));

  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'ItemList',
    itemListElement: itemListElement,
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateBreadcumbSchema = (data) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.woodenstreet.com/';

  const lastTwoCategories = data?.slice(-2);
  const itemListElement = lastTwoCategories?.map((cat, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: cat.text,
    item: `${baseUrl}/${cat.href}`,
  }));
  const schemaData = {
    '@context': 'https://schema.org/',
    '@type': 'BreadcrumbList',
    itemListElement: itemListElement,
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateOnlineStore = () => {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OnlineStore',
        name: 'Wooden Street',
        url: process.env.NEXT_PUBLIC_SITE_URL,
        sameAs: [
          'https://www.facebook.com/woodenstreet/',
          'https://x.com/wooden_street',
          'https://www.instagram.com/woodenstreet/',
          'https://www.youtube.com/c/woodenstreetofficial',
          'https://in.linkedin.com/company/wooden-street',
          'https://in.pinterest.com/woodenstreet/'
        ],
        logo: `${process.env.NEXT_PUBLIC_SITE_URL}/images/svg/new-logo.svg`,
        ContactPoint: {
          contactType: 'Customer Service',
          email: 'support@woodenstreet.com',
          telephone: '+91 9314444747',
        },
        taxID: '08AAFCT4410K1ZB',
        iso6523Code: '9001:U36100RJ2015PTC047992',
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: ['IN'],
          returnPolicyCountry: 'IN',
          returnPolicyCategory: 'MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 3,
          returnMethod: 'ReturnByMail',
          returnFees: 'FreeReturn',
          refundType: 'FullRefund',
        },
      },
    ],
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateOfflineFurniture = () => {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Wooden Street',
            item: process.env.NEXT_PUBLIC_SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Wooden Street Furniture Store',
            item: `${process.env.NEXT_PUBLIC_SITE_URL}/offline-furniture-store`,
          },
        ],
      },
      {
        '@type': 'FurnitureStore',
        name: 'Wooden Street Furniture Stores',
        image: `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}/images/store-new/store-banner.jpg`,
        '@id': '',
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/offline-furniture-store`,
        telephone: '+91-9314444747',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '10:00',
          closes: '22:00',
        },
        sameAs: [
          'https://www.facebook.com/woodenstreet/',
          'https://x.com/wooden_street',
          'https://www.instagram.com/woodenstreet/',
          'https://www.youtube.com/c/woodenstreetofficial',
          'https://in.linkedin.com/company/wooden-street',
          'https://in.pinterest.com/woodenstreet/',
          process.env.NEXT_PUBLIC_SITE_URL,
        ],
      },
    ],
  };

  return JSON.stringify(schemaData, null, 2);
};

export const generateHomeSchema = () => {
  const schemaData = {
    url: process.env.NEXT_PUBLIC_SITE_URL,
    logo: `${process.env.NEXT_PUBLIC_SITE_URL}/images/svg/new-logo.svg`,
    name: 'Wooden Street',
    '@type': 'Organization',
    sameAs: [
      "https://www.facebook.com/woodenstreet/",
      "https://twitter.com/wooden_street",
      "https://www.instagram.com/woodenstreet/",
      "https://www.youtube.com/c/woodenstreetofficial",
      "https://in.linkedin.com/company/wooden-street",
      "https://in.pinterest.com/woodenstreet/"
    ],
    address: {
      "@type": "PostalAddress",
      postalCode: "302001",
      addressRegion: "Jaipur",
      streetAddress: "101-104, Luhadia Tower, Ashok Marg",
      addressLocality: "C Scheme",
      addressCountry: "IN"
    },
    founder: [
      { name: "Lokender Ranawat", "@type": "Person" },
      { name: "Virendra Ranawat", "@type": "Person" },
      // { name: "Dinesh Pratap Singh", "@type": "Person" },
      // { name: "Vikas Baheti", "@type": "Person" }
    ],
    "@context": "https://schema.org",
    legalName: "Wooden Street Furniture Pvt Ltd",
    ContactPoint: {
      '@type': 'ContactPoint',
      email: "support@woodenstreet.com",
      telephone: '+91-9314444747',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'Hindi'],
    },
  };

  return JSON.stringify(schemaData, null, 2);
};


export const generateFurnitureStoreSchema = (data) => {
  if (data?.is_store != 1) return null;
  const image = `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${data?.mid1_banner_image?.[0]?.image || ''}`;
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: data?.description?.title,
    "address": parseAddressToSchema(he.decode(data?.description?.store_address)),
    logo: `${process.env.NEXT_PUBLIC_SITE_URL}/images/svg/new-logo.svg`,
    "image": image,
    "telephone": "+91 9314444747",
    "url": `${process.env.NEXT_PUBLIC_SITE_URL}/${data?.slug}`,
    "priceRange": "₹299–₹200999",
    "hasMap": data?.mid1_banner_url, //todo
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": data?.latitude,
      "longitude": data?.longitude
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "22:00"
    }
  };
  return JSON.stringify(schemaData, null, 2);
};

function parseAddressToSchema(rawAddress) {
  if (!rawAddress || typeof rawAddress !== 'string') return null;

  const parts = rawAddress.split(',').map(p => p.trim());

  // Extract the last element as the postal code (assuming it's the pincode)
  const postalCode = parts.pop().match(/\d{6}$/)?.[0] || '';

  return {
    "@type": "PostalAddress",
    "streetAddress": parts.slice(0, 4).join(', '),
    "addressLocality": parts[4] || '',
    "addressRegion": [parts[5], parts[6]].filter(Boolean).join(', '),
    "postalCode": postalCode,
    "addressCountry": "IN"
  };
}