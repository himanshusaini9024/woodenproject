import CategoryText from '@/components/categories/category-text';
import ScrollToTopButton from '@/components/common/ScrollTop';
import HocHead from '@/components/HOC/HocHead';
import HappyWords from '@/components/home/happy-words';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
//import { homePageMobile } from '@/utils/generateDefultLocationPage';
import ShopByCategories from '@/components/homenew/ShopByCategories';
import { GetServerSideProps } from 'next';
import React, { ReactElement, useEffect } from 'react';

//import VideoWrapper from '@/components/homenew/VideoWrapper';

// import { apiService } from '@/services/ApiService';
import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';

import ProductSliderSection from '@/components/common/ProductSliderSection';
import CategoryGrid from '@/components/homenew/CategoryGrid';
import CategoryShowcase from '@/components/homenew/CategoryShowcase';
import Festivecollection from '@/components/homenew/Festivecollection';
import HeroSwiper from '@/components/homenew/HeroSwiper';
import MediaPartners from '@/components/homenew/MediaPartners';
import Midbannerslider from '@/components/homenew/Midbannerslider';
import ProductCarousel from '@/components/homenew/ProductCarousel';
import ProductVideoCarousel from '@/components/homenew/ProductVideoCarousel';
import StoreDiscount from '@/components/homenew/StoreDiscount';
import StoresInIndia from '@/components/homenew/stores';
import Usps from '@/components/homenew/usps/Usps';
import { useRecentProducts } from '@/utils/trackRecentProduct';
import LazyLoadComponent from '@/components/lazyLoad/lazyLoad';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const data = {
      seo: {
        meta: {
          title:
            'Furniture @upto 50% OFF | Online Furniture Store in India Wooden Street',
          description:
            'Woodenstreet - #1 online furniture store in India. Explore & shop exclusive office & home furniture online at the best prices on our website. FREE shipping, No cost EMI',
          keyword: '',
          robots: 'INDEX, FOLLOW',
          image:
            'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/hero-swiper/main/wooden-sofa.png',
        },
        jsonLdData:
          '<script type="application/ld+json">\r\n{\r\n  "@context": "https://schema.org",\r\n  "@type": "Organization",\r\n  "url": "https://www.woodenstreet.com",\r\n  "logo": "https://www.woodenstreet.com/images/svg/new-logo.svg",\r\n  "name": "Wooden Street",\r\n  "legalName": "Wooden Street Furniture Pvt Ltd",\r\n  "sameAs": [\r\n    "https://www.facebook.com/woodenstreet/",\r\n    "https://twitter.com/wooden_street",\r\n    "https://www.instagram.com/woodenstreet/",\r\n    "https://www.youtube.com/c/woodenstreetofficial",\r\n    "https://in.linkedin.com/company/wooden-street",\r\n    "https://in.pinterest.com/woodenstreet/"\r\n  ],\r\n  "address": {\r\n    "@type": "PostalAddress",\r\n    "streetAddress": "101-104, Luhadia Tower, Ashok Marg",\r\n    "addressLocality": "C Scheme",\r\n    "addressRegion": "Jaipur",\r\n    "postalCode": "302001",\r\n    "addressCountry": "IN"\r\n  },\r\n  "founder": [\r\n    {\r\n      "@type": "Person",\r\n      "name": "Lokender Ranawat"\r\n    },\r\n    {\r\n      "@type": "Person",\r\n      "name": "Virendra Ranawat"\r\n    },\r\n    {\r\n      "@type": "Person",\r\n      "name": "Dinesh Pratap Singh"\r\n    }\r\n  ],\r\n  "contactPoint": {\r\n    "@type": "ContactPoint",\r\n    "email": "support@woodenstreet.com",\r\n    "telephone": "+91-9314444747",\r\n    "contactType": "customer service",\r\n    "areaServed": "IN",\r\n    "availableLanguage": ["en", "hi"]\r\n  }\r\n}\r\n</script>\r\n',
      },
      mobile: [
        {
          component: 'shop-by-categories',
          section: {
            title: 'Shop By Categories',
            headingtag: '2',
            subtitle: '',
            items: [
              {
                tabName: 'All',
                items: [
                  {
                    id: 1688,
                    pagetype: 'category',
                    name: 'Sofas',
                    mobile: true,
                    href: '/sofa',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa.png?v=3800',
                    alt: 'Buy Sofas Online',
                  },
                  {
                    id: 5348,
                    pagetype: 'category',
                    name: 'Beds',
                    href: '/all-beds',
                    mobile: true,
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-beds.png?v=3800',
                    alt: 'Buy Beds Online',
                  },
                  {
                    id: 44,
                    pagetype: 'category',
                    name: 'Dining',
                    mobile: true,
                    href: '/all-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-dining-table-sets.jpg',
                    alt: 'Buy Dining Online',
                  },
                  {
                    id: 17,
                    pagetype: 'category',
                    name: 'TV Units',
                    mobile: true,
                    href: '/tv-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/tv-units.jpg',
                    alt: 'Buy TV Units Online',
                  },
                  {
                    id: 25,
                    pagetype: 'category',
                    name: 'Coffee Tables',
                    mobile: true,
                    href: '/coffee-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/coffee-tables.png?v=3800',
                    alt: 'Buy Coffee Tables Online',
                  },
                  {
                    id: 177,
                    pagetype: 'category',
                    name: 'Kitchen Cabinets',
                    mobile: true,
                    href: '/kitchen-cabinets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/kitchen-cabinets.png?v=3800',
                    alt: 'Buy Kitchen Cabinets Online',
                  },
                  {
                    id: 54,
                    pagetype: 'category',
                    name: 'Cabinets',
                    mobile: true,
                    href: '/cabinet-sideboards',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cabinet-sideboards.jpg',
                    alt: 'Buy Cabinets Online',
                  },
                  {
                    id: 22,
                    pagetype: 'category',
                    name: 'Bookshelves',
                    mobile: true,
                    href: '/bookshelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bookshelves.jpg',
                    alt: 'Buy Bookshelves Online',
                  },
                  {
                    id: 116,
                    pagetype: 'category',
                    name: 'Diwan Beds',
                    href: '/divan-beds',
                    mobile: true,
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/divan-beds.png?v=3800',
                    alt: 'Buy Diwan Beds Online',
                  },
                  {
                    id: 91,
                    pagetype: 'category',
                    name: 'Wardrobes',
                    mobile: true,
                    href: '/wardrobes',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wardrobes.jpg',
                    alt: 'Buy Wardrobes Online',
                  },
                  {
                    id: 43,
                    pagetype: 'category',
                    mobile: true,
                    name: 'Benches',
                    href: '/benches',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/benches.png?v=3800',
                    alt: 'Buy Benches Online',
                  },

                  {
                    id: 13,
                    pagetype: 'category',
                    name: 'Sofa Cum Bed',
                    mobile: true,
                    href: '/sofa-cum-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-cum-beds.jpg',
                    alt: 'Buy Sofa Cum Bed Online',
                  },
                  {
                    id: 1079,
                    pagetype: 'category',
                    name: 'Recliners',
                    mobile: true,
                    href: '/recliners',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/recliners.png?v=3800',
                    alt: 'Buy Recliners Online',
                  },

                  {
                    id: 36,
                    pagetype: 'category',
                    name: 'Lounge Chairs',
                    href: '/lounge-chairs',
                    mobile: true,
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/lounge-chair.jpg',
                    alt: 'Buy Lounge Chairs Online',
                  },
                  {
                    id: 19,
                    pagetype: 'category',
                    name: 'Shoe Racks',
                    mobile: true,
                    href: '/shoe-racks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/shoe-rack.jpg?v=3800',
                    alt: 'Buy Shoe Racks Online',
                  },
                  {
                    id: 68,
                    pagetype: 'category',
                    name: 'Dressing Table',
                    mobile: true,
                    href: '/dressing-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dressing-tables.png?v=3800',
                    alt: 'Buy Dressing Table Online',
                  },
                  {
                    id: 29,
                    pagetype: 'category',
                    name: 'All Study Tables',
                    mobile: true,
                    href: '/all-study-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-study-tables.jpg',
                    alt: 'Buy All Study Tables Online',
                  },
                  {
                    id: 21,
                    pagetype: 'category',
                    name: 'Home Temple',
                    href: '/home-temple',
                    mobile: true,
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/home-temple.jpg',
                    alt: 'Buy Home Temple Online',
                  },
                  {
                    id: 548,
                    pagetype: 'category',
                    name: 'Mattresses',
                    mobile: true,
                    href: '/mattress-online',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-online.png?v=3800',
                    alt: 'Buy Mattresses Online',
                  },
                  {
                    id: 21,
                    pagetype: 'category',
                    name: 'Outdoor Furniture',
                    mobile: true,
                    href: '/outdoor-furniture',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/outdoor-furniture.jpg?v=3800@',
                    alt: 'Buy Furniture Online',
                  },
                  {
                    id: 67,
                    pagetype: 'information',
                    name: 'Modular Kitchen Designs',
                    href: '/modular-kitchen-designs',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mdf-kitchen.jpg',
                    alt: 'Buy Modular Kitchen Design Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    // menuName: 'Living',
                    href: '#',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=4000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Living',
                items: [
                  {
                    id: 30,
                    pagetype: 'information',
                    name: 'Sofa Sets',
                    href: '/sofa-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-sets.png?v=3800',
                    alt: 'Buy Sofa Sets Online',
                  },
                  {
                    id: 25,
                    pagetype: 'category',
                    name: 'Coffee Tables',
                    href: '/coffee-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/coffee-tables.png?v=3800',
                    alt: 'Buy Coffee Tables Online',
                  },
                  {
                    id: 17,
                    pagetype: 'category',
                    name: 'TV Units',
                    href: '/tv-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/tv-units.png?v=3800',
                    alt: 'Buy TV Units Online',
                  },
                  {
                    id: 36,
                    pagetype: 'category',
                    name: 'Lounge Chairs',
                    href: '/lounge-chairs',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/lounge-chairs.png?v=3800',
                    alt: 'Buy Lounge Chairs Online',
                  },
                  {
                    id: 135,
                    pagetype: 'category',
                    name: 'Side Tables',
                    href: '/side-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/side-tables.png?v=3800',
                    alt: 'Buy Side Tables Online',
                  },
                  {
                    id: 19,
                    pagetype: 'category',
                    name: 'Shoe Racks',
                    href: '/shoe-racks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/shoe-racks.png?v=3800',
                    alt: 'Buy Shoe Racks Online',
                  },
                  {
                    id: 54,
                    pagetype: 'category',
                    name: 'Cabinets',
                    href: '/cabinet-sideboards',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cabinet-sideboards.png?v=3800',
                    alt: 'Buy Cabinets Online',
                  },
                  {
                    id: 13,
                    pagetype: 'category',
                    name: 'Sofa Cum Bed',
                    href: '/sofa-cum-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-cum-beds.jpg',
                    alt: 'Buy Sofa Cum Bed Online',
                  },
                  {
                    id: 1079,
                    pagetype: 'category',
                    name: 'Recliners',
                    href: '/recliners',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/recliners.png?v=3800',
                    alt: 'Buy Recliners Online',
                  },
                  {
                    id: 22,
                    pagetype: 'category',
                    name: 'Bookshelves',
                    href: '/bookshelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bookshelves.png?v=3800',
                    alt: 'Buy Bookshelves Online',
                  },
                  {
                    id: 1084,
                    pagetype: 'category',
                    name: 'Floor Lamps',
                    href: '/floor-lamps',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/floor-lamps.png?v=3800',
                    alt: 'Buy Floor Lamps Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    href: '#',
                    menuName: 'Living',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=4000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Bedroom',
                items: [
                  {
                    id: 412,
                    pagetype: 'information',
                    name: 'Beds',
                    href: '/beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/beds.png?v=3800',
                    alt: 'Buy Beds Online',
                  },
                  {
                    id: 61,
                    pagetype: 'category',
                    name: 'King Size Bed',
                    href: '/king-size-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/king-size-beds.png?v=3800',
                    alt: 'Buy King Size Bed Online',
                  },
                  {
                    id: 59,
                    pagetype: 'category',
                    name: 'Queen Size Beds',
                    href: '/queen-size-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/queen-size-beds.png?v=3800',
                    alt: 'Buy Queen Size Beds Online',
                  },
                  {
                    id: 116,
                    pagetype: 'category',
                    name: 'Diwan Beds',
                    href: '/divan-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/divan-beds.png?v=3800',
                    alt: 'Buy Diwan Beds Online',
                  },
                  {
                    id: 13,
                    pagetype: 'category',
                    name: 'Sofa Cum Bed',
                    href: '/sofa-cum-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-cum-beds.png?v=3800',
                    alt: 'Buy Sofa Cum Bed Online',
                  },
                  {
                    id: 67,
                    pagetype: 'category',
                    name: 'Bedside Table',
                    href: '/bedside-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bedside-tables.png?v=3800',
                    alt: 'Buy Bedside Table Online',
                  },
                  {
                    id: 91,
                    pagetype: 'category',
                    name: 'Wardrobes',
                    href: '/wardrobes',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wardrobes.png?v=3800',
                    alt: 'Buy Wardrobes Online',
                  },
                  {
                    id: 68,
                    pagetype: 'category',
                    name: 'Dressing Table',
                    href: '/dressing-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dressing-tables.png?v=3800',
                    alt: 'Buy Dressing Table Online',
                  },
                  {
                    id: 548,
                    pagetype: 'category',
                    name: 'Mattresses',
                    href: '/mattress-online',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-online.png?v=3800',
                    alt: 'Buy Mattresses Online',
                  },
                  {
                    id: 566,
                    pagetype: 'category',
                    name: 'Bed Sheets',
                    href: '/bed-sheets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bed-sheets.png?v=3800',
                    alt: 'Buy Bed Sheets Online',
                  },
                  {
                    id: 66,
                    pagetype: 'category',
                    name: 'Breakfast Tables',
                    href: '/breakfast-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/breakfast-tables.png?v=3800',
                    alt: 'Buy Breakfast Tables Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    href: '#',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=4000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Dining',
                items: [
                  {
                    id: 47,
                    pagetype: 'category',
                    name: '6 Seater Dining',
                    href: '/6-seater-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/6-seater-dining-table-sets.png?v=3800',
                    alt: 'Buy 6 Seater Dining Online',
                  },
                  {
                    id: 46,
                    pagetype: 'category',
                    name: '4 Seater Dining',
                    href: '/4-seater-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/4-seater-dining-table-sets.png?v=3800',
                    alt: 'Buy 4 Seater Dining Online',
                  },
                  {
                    id: 48,
                    pagetype: 'category',
                    name: 'Dining Tables',
                    href: '/dining-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dining-tables.png?v=3800',
                    alt: 'Buy Dining Tables Online',
                  },
                  {
                    id: 43,
                    pagetype: 'category',
                    name: 'Benches',
                    href: '/benches',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/benches.png?v=3800',
                    alt: 'Buy Benches Online',
                  },
                  {
                    id: 383,
                    pagetype: 'category',
                    name: 'Dining Chairs',
                    href: '/dining-chairs',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dining-chairs.png?v=3800',
                    alt: 'Buy Dining Chairs Online',
                  },
                  {
                    id: 712,
                    pagetype: 'category',
                    name: 'Kitchen Racks',
                    href: '/kitchen-racks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/kitchen-racks.png?v=3800',
                    alt: 'Buy Kitchen Racks Online',
                  },
                  {
                    id: 177,
                    pagetype: 'category',
                    name: 'Kitchen Cabinets',
                    href: '/kitchen-cabinets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/kitchen-cabinets.png?v=3800',
                    alt: 'Buy Kitchen Cabinets Online',
                  },
                  {
                    id: 540,
                    pagetype: 'category',
                    name: 'Crockery Units',
                    href: '/crockery-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/crockery-units.png?v=3800',
                    alt: 'Buy Crockery Units Online',
                  },
                  {
                    id: 53,
                    pagetype: 'category',
                    name: 'Bar Cabinets',
                    href: '/bar-cabinets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bar-cabinets.png?v=3800',
                    alt: 'Buy Bar Cabinets Online',
                  },
                  {
                    id: 1113,
                    pagetype: 'category',
                    name: 'Serving Trays',
                    href: '/serving-trays',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/serving-trays.png?v=3800',
                    alt: 'Buy Serving Trays Online',
                  },
                  {
                    id: 1159,
                    pagetype: 'category',
                    name: 'Table Runners',
                    href: '/table-runner',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/table-runner.png?v=3800',
                    alt: 'Buy Table Runners Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    href: '#',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=4000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Mattress',
                items: [
                  {
                    id: 550,
                    pagetype: 'category',
                    name: 'King Size Mattress',
                    href: '/king-size-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/king-size-mattress.png?v=3800',
                    alt: 'Buy King Size Mattress Online',
                  },
                  {
                    id: 551,
                    pagetype: 'category',
                    name: 'Queen Size Mattress',
                    href: '/queen-size-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/queen-size-mattress.png?v=3800',
                    alt: 'Buy Queen Size Mattress Online',
                  },
                  {
                    id: 1841,
                    pagetype: 'category',
                    name: 'Memory Foam Mattress',
                    href: '/memory-foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/memory-foam-mattress.png?v=3800',
                    alt: 'Buy Memory Foam Mattress Online',
                  },
                  {
                    id: 1857,
                    pagetype: 'category',
                    name: 'Foam Mattress',
                    href: '/foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/foam-mattress.png?v=3800',
                    alt: 'Buy Foam Mattress Online',
                  },
                  {
                    id: 1807,
                    pagetype: 'category',
                    name: 'Orthopedic Mattress',
                    href: '/orthopedic-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/orthopedic-mattress.png?v=3800',
                    alt: 'Buy Orthopedic Mattress Online',
                  },
                  {
                    id: 700,
                    pagetype: 'category',
                    name: 'Cool Gel Mattress',
                    href: '/cool-gel-memory-foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cool-gel-memory-foam-mattress.png?v=3800',
                    alt: 'Buy Cool Gel Mattress Online',
                  },
                  {
                    id: 1219,
                    pagetype: 'category',
                    name: 'Mattress Protectors',
                    href: '/mattress-protectors',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-protectors.png?v=3800',
                    alt: 'Buy Mattress Protectors Online',
                  },
                  {
                    id: 1765,
                    pagetype: 'category',
                    name: 'Mattress Toppers',
                    href: '/mattress-toppers',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-toppers.png?v=3800',
                    alt: 'Buy Mattress Toppers Online',
                  },
                  {
                    id: 1689,
                    pagetype: 'category',
                    name: 'Pillows',
                    href: '/pillow',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/pillow.png?v=3800',
                    alt: 'Buy Pillows Online',
                  },
                  {
                    id: 2133,
                    pagetype: 'category',
                    name: 'Cervical Pillows',
                    href: '/cervical-pillows',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cervical-pillows.png?v=3800',
                    alt: 'Buy Cervical Pillows Online',
                  },
                  {
                    id: 3847,
                    pagetype: 'category',
                    name: 'Cuddle Pillow',
                    href: '/cuddle-pillow',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cuddle-pillow.png?v=3800',
                    alt: 'Buy Cuddle Pillow Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    href: '#',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=4000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Decor',
                items: [
                  {
                    id: 21,
                    pagetype: 'category',
                    name: 'Home Temple',
                    href: '/home-temple',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/home-temple.png?v=3800',
                    alt: 'Buy Home Temple Online',
                  },
                  {
                    id: 72,
                    pagetype: 'category',
                    name: 'Wall Decor',
                    href: '/wall-decor',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-decor.png?v=3800',
                    alt: 'Buy Wall Decor Online',
                  },
                  {
                    id: 1861,
                    pagetype: 'category',
                    name: 'Vases',
                    href: '/vases',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/vases.png?v=3800',
                    alt: 'Buy Vases Online',
                  },
                  {
                    id: 1170,
                    pagetype: 'category',
                    name: 'Table Decor',
                    href: '/table-decor',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/table-decor.png?v=3800',
                    alt: 'Buy Table Decor Online',
                  },
                  {
                    id: 1092,
                    pagetype: 'category',
                    name: 'Wall Clocks',
                    href: '/wall-clocks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-clocks.png?v=3800',
                    alt: 'Buy Wall Clocks Online',
                  },
                  {
                    id: 18,
                    pagetype: 'category',
                    name: 'Wall Shelves',
                    href: '/wall-shelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-shelves.png?v=3800',
                    alt: 'Buy Wall Shelves Online',
                  },
                  {
                    id: 1707,
                    pagetype: 'category',
                    name: 'Mirrors',
                    href: '/mirrors',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mirrors.png?v=3800',
                    alt: 'Buy Mirrors Online',
                  },
                  {
                    id: 1100,
                    pagetype: 'category',
                    name: 'Artificial Plants',
                    href: '/artificial-plants',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/artificial-plants.png?v=3800',
                    alt: 'Buy Artificial Plants Online',
                  },
                  {
                    id: 1197,
                    pagetype: 'category',
                    name: 'Key Holders',
                    href: '/key-holders',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/key-holders.png?v=3800',
                    alt: 'Buy Key Holders Online',
                  },
                  {
                    id: 1113,
                    pagetype: 'category',
                    name: 'Serving Trays',
                    href: '/serving-trays',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/serving-trays.png?v=3800',
                    alt: 'Buy Serving Trays Online',
                  },
                  {
                    id: 70,
                    pagetype: 'category',
                    name: 'Candle Stands',
                    href: '/candle-stands',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/candle-stands.png?v=3800',
                    alt: 'Buy Candle Stands Online',
                  },
                  {
                    id: 'clickMenu',
                    pagetype: 'information',
                    name: '',
                    href: '#',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/viewall.png?v=5000@@',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
            ],
          },
        },
        {
          component: 'hero-swiper',
          section: {
            main: [
              {
                id: 12,
                pagetype: 'category',
                name: 'Wooden Christmas Sale',
                href: '/weekend-deals',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/wooden-sofa.png?v=3111800@',
                alt: 'Online Furniture Shopping Website',
              },
              {
                id: 5348,
                pagetype: 'category',
                name: 'Beds',
                href: '/all-beds',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/all-beds.png?v=3800@',
                alt: 'Online Furniture Store | Furniture Shop Near Me',
              },

              {
                id: 13,
                pagetype: 'category',
                name: 'Sofa Cum Beds',
                href: '/sofa-cum-beds',
                image:
                  'data/ws-nextjs/homenew-production/shop-by-categories/sofacumbeds.jpeg?v=3800@',
                alt: 'Buy Sofa Cum Beds Online',
              },
              {
                id: 47,
                pagetype: 'category',
                name: '6 Seater Dining',
                href: '/6-seater-dining-table-sets',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/6-seater-dining-table-sets.png?v=3800@',
                alt: 'Buy Furniture Online in India',
              },
              {
                id: 11,
                pagetype: 'category',
                name: 'Fabric Sofa',
                href: '/fabric-sofas',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/fabric-sofas.png?v=3800@',
                alt: 'Online Furniture Store | Furniture Shop Near Me',
              },
              {
                id: 25,
                pagetype: 'category',
                name: 'Coffee Tables',
                href: '/coffee-tables',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/coffee-tables.png?v=3800@',
                alt: 'Buy Furniture Online',
              },
              // {
              //   id: 12,
              //   pagetype: 'category',
              //   name: 'Wooden Sofa',
              //   href: '/wooden-sofa',
              //   image:
              //     'data/ws-nextjs/homenew-production/hero-swiper/main/wooden-sofa.png?v=3800@',
              //   alt: 'Online Furniture Shopping Website',
              // },
              {
                id: 36,
                pagetype: 'category',
                name: 'Lounge Chairs',
                href: '/lounge-chairs',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/lounge-chairs.png?v=3800@',
                alt: 'Buy Online Furniture in India',
              },
              {
                id: 29,
                pagetype: 'category',
                name: 'All Study Tables',
                href: '/all-study-tables',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/all-study-tables.png?v=3800@',
                alt: 'Buy Furniture Online',
              },
              {
                id: 21,
                pagetype: 'category',
                name: 'Outdoor Furniture',
                href: '/outdoor-furniture',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/outdoor-furniture.jpg?v=3800@',
                alt: 'Buy Furniture Online',
              },
            ],
          },
        },
        {
          component: 'usp-strip',
          section: {
            banks: [
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/hdfc-bank-m-1.png?v=3900@',
                alt: 'Hdfc Offer',
              },
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/no-cost-emi-m.png?v=3800',
                alt: 'No Cost Emi',
              },
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/store-offer-m-new11.png?v=3800',
                alt: 'Store Offer',
              },
            ],
            usps: [
              {
                image: 'data/ws-nextjs/homenew-production/usps/customers.png',
                text: '20 Lakh+ Customers',
                alt: '20 Lakh+ Customers Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/delivery.png',
                text: 'Free <br/> Delivery',
                alt: 'Free Delivery & Installation Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/warranty.png',
                text: 'Best <br/> Warranty*',
                alt: 'Best Warranty* Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/stores.png',
                text: '15 Lakh sq. ft. Mfg. Unit',
                alt: 'Mfg. Unit Icon',
              },
            ],
          },
        },
        {
          component: 'product-carousel-client',
          section: {
            title: 'Still Looking For This',
            subtitle: 'A Choice You Can Rely On for Indian Homes',
            bgColor: '#FAEFE6',
            products: [],
          },
        },
        {
          component: 'store-banner',
          section: {
            storeimage: [
              {
                image:
                  'data/ws-nextjs/homenew-production/data/ws-nextjs/homenew-production/discount-strip.png?v=3800',
                alt: 'Discount',
              },
            ],
          },
        },
        {
          component: 'experience-stores',
          section: {
            title:
              '<p class="flex justify-center items-center gap-2 text-sm md:text-2xl leading-6 font-redhatMedium text-secondarytext text-center">\n          <strong class="text-4xl md:text-2xl leading-6">94+ </strong>\n          <span class="text-left leading-4 tracking-wide">\n            Experience Stores <br class="md:hidden" /> Across India\n          </span>\n        </p>',
            bgcolor: null,
            viewAll: {
              label: 'View All Stores',
              href: '/offline-furniture-store',
            },
            cta: [
              {
                label: 'Visit Nearest Store',
                href: '/offline-furniture-store',
              },
              {
                label: 'Book an Appointment',
                href: '#modal',
              },
            ],
            media: {
              type: 'video',
              url: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/experience-stores/store.mp4',
              thumbnail:
                'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/experience-stores/store-thumb.png',
            },
            items: [
              {
                name: 'Bangalore',
                count: '15 Stores',
                href: '/furniture-store-bangalore',
                image: 'data/store page/Bangalore .png',
                alt: 'Furniture Store in Bangalore',
              },
              {
                name: 'Hyderabad',
                count: '10 Stores',
                href: '/furniture-store-hyderabad',
                image: 'data/store page/Hyderabad.png',
                alt: 'Furniture Store in Hyderabad',
              },
              {
                name: 'Mumbai',
                count: '9 Stores',
                href: '/furniture-store-mumbai',
                image: 'data/store page/Mumbai.png',
                alt: 'Furniture Store in Mumbai',
              },
              {
                name: 'Pune',
                count: '9 Stores',
                href: '/furniture-store-pune',
                image: 'data/store page/Pune.png',
                alt: 'Furniture Store in Pune',
              },
              {
                name: 'Chennai',
                count: '7 Stores',
                href: '/furniture-store-chennai',
                image: 'data/store page/Chennai.png',
                alt: 'Furniture Store in Chennai',
              },
              {
                name: 'Delhi',
                count: '4 Stores',
                href: '/furniture-store-delhi',
                image: 'data/store page/Delhi.png',
                alt: 'Furniture Store in Delhi',
              },
              {
                name: 'Noida',
                count: '4 Stores',
                href: '/furniture-store-noida',
                image: 'data/store page/Noida .png',
                alt: 'Furniture Store in Noida',
              },
              {
                name: 'Kolkata',
                count: '3 Stores',
                href: '/furniture-store-kolkata',
                image: 'data/store page/Kolkata..png',
                alt: 'Furniture Store in Kolkata',
              },
              {
                name: 'Gurgaon',
                count: '3 Stores',
                href: '/furniture-store-gurgaon',
                image: 'data/store page/Gurugram.png',
                alt: 'Furniture Store in Gurgaon',
              },
              {
                name: 'Jaipur',
                count: '2 Stores',
                href: '/furniture-store-jaipur',
                image: 'data/store page/jaipur.png',
                alt: 'Furniture Store in Jaipur',
              },
              {
                name: 'Udaipur',
                count: '2 Stores',
                href: '/furniture-store-udaipur',
                image: 'data/store page/udaipur.png',
                alt: 'Furniture Store in Udaipur',
              },
              {
                name: 'View More',
                count: '23+ Cities',
                href: '/offline-furniture-store',
                image: null,
                alt: 'WoodenStreet offline furniture store',
              },
            ],
          },
        },
        {
          component: 'category-showcase',
          section: {
            title:
              "India's Finest <h1 class='inline-block'>Online Furniture</h1> Brand",
            subtitle:
              "Buy <a class='text-primaryBg' href='/furniture'>Furniture</a> Online from our extensive collection of wooden furniture units to give your home an elegant touch at affordable prices. We offer a wide range of wooden furniture online to suit your home interiors. You can either buy furniture carved out of solid wood material from our offerings or get it customized to match your requirements. Buy furniture online and find the features, functionality, dimensions of the products, all with great ease. You can also avail the exciting deals and discount offers on our online furniture store.",
            categories: [
              {
                id: 17,
                pagetype: 'information',
                name: 'Living Room',
                href: '/living-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/living-room-furniture.png?v=3800',
                alt: 'Living Room Furniture',
              },
              {
                id: 19,
                pagetype: 'information',
                name: 'Bedroom',
                href: '/bedroom-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/bedroom-furniture.png?v=3800',
                alt: 'Bedroom Furniture',
              },
              {
                id: 18,
                pagetype: 'information',
                name: 'Dining Room',
                href: '/dining-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/dining-room-furniture.png?v=3800',
                alt: 'Dining Room Furniture',
              },
              {
                id: 28,
                pagetype: 'information',
                name: 'Study',
                href: '/study-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/study-room-furniture.png?v=3800',
                alt: 'Study Furniture',
              },
              {
                id: 21,
                pagetype: 'information',
                name: 'Outdoor',
                href: '/outdoor-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/outdoor-furniture.png?v=3800',
                alt: 'Outdoor Furniture',
              },
              {
                id: 400,
                pagetype: 'information',
                name: 'Kitchen',
                href: '/kitchen-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/kitchen-furniture.png?v=3800',
                alt: 'Kitchen Furniture',
              },
            ],
          },
        },
        {
          component: 'mid-banners',
          section: [
            {
              id: 13,
              pagetype: 'category',
              name: 'Deal Of The Day',
              href: '/product/feltro-sofa-cum-bed-honey-finish',
              image:
                'data/ws-nextjs/homenew-production/weekendsale/sofa-banner-m.jpg',
              alt: 'woodenstreet - Deal Of The Day',
            },
            {
              id: 548,
              pagetype: 'category',
              name: 'Mattresses',
              href: '/mattress-online',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/mattress-online.png?v=3800@',
              alt: 'woodenstreet - Mattresses',
            },
            {
              id: 17,
              pagetype: 'category',
              name: 'TV Units',
              href: '/tv-units',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/tv-units.png?v=3800@',
              alt: 'woodenstreet - TV Units',
            },
            {
              id: 1689,
              pagetype: 'category',
              name: 'Pillows',
              href: '/pillow',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/pillow.png?v=3800@',
              alt: 'woodenstreet - Pillows',
            },
          ],
        },
        {
          component: 'product-carousel',
          section: {
            title: 'Discover what’s new',
            subtitle: 'Designed to refresh your everyday life',
            cta: {
              id: 1976,
              pagetype: 'category',
              label: 'View All',
              href: '/new-arrivals',
            },
            bgColor: '#F5F5F5',
            products: [
              {
                product_id: 92622,
                name: 'Samvaad 3 Seater Sofa with Cane Accents (Cotton, Jade Ivory)',
                url: 'product/samvaad-3-seater-sofa-with-cane-accents-cotton-jade-ivory',
                image:
                  'cache/data/Chesterbury-sofa/Jade-Ivory/78956-750x650.jpg',
                alt: 'Samvaad 3 Seater Sofa with Cane Accents (Cotton, Jade Ivory)',
                quantity: 5,
                price: '79999.0000',
                special_price: 49989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92622.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92622.png',
              },
              {
                product_id: 88672,
                name: 'Ayaana Sheesham Wood 3 Seater Sofa Cum Bed with Cane Weaving & Premium Upholstery (Teak Finish)',
                url: 'product/ayaana-sheesham-wood-3-seater-sofa-cum-bed-with-cane-weaving-premium-upholstry-teak-finish',
                image:
                  'cache/data/sofa-beds/ayaana-sheesham-wood-3-seater-sofa-cum-bed-with-cane-weaving-teak-finish/1-750x650.jpg',
                alt: 'Ayaana Wooden 3 Seater Sofa Cum Bed | Pull Out Sofa Bed with Cane Weaving | 36 month Warranty and Free Delivery in India',
                quantity: 5,
                price: '90435.0000',
                special_price: 63989,
                flat_off: 3000,
                star: 4.5,
                rating: 36,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88672.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88672.png',
              },
              {
                product_id: 92611,
                name: 'Tarashi Ash Wood Coffee Tables, Set of 2 (Teak Finish)',
                url: 'product/tarashi-ash-wood-coffee-tables-set-of-2-teak-finish',
                image: 'cache/data/Tarashi-coffee table/6-750x650.jpg',
                alt: 'Tarashi Ash Wood Coffee Tables, Set of 2 (Teak Finish)',
                quantity: 5,
                price: '39185.0000',
                special_price: 24989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92611.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92611.png',
              },
              {
                product_id: 92726,
                name: 'Estelle Mango Wood and Cane TV Unit (Teak Finish)',
                url: 'product/estelle-mango-wood-and-cane-tv-unit-teak-finish',
                image:
                  'cache/data/tv-units-mdf/Estelle Mango Wood /NEW 3D IMG/203-750x650.jpg',
                alt: 'Estelle Mango Wood and Cane TV Unit (Teak Finish)',
                quantity: 5,
                price: '45782.0000',
                special_price: 29989,
                flat_off: 0,
                star: 4.3,
                rating: 13,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92726.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92726.png',
              },
              {
                product_id: 92709,
                name: 'Balikos Ash Wood Bed with 4 Drawer Storage and Cane Detailing (King Size, Teak Finish)',
                url: 'product/balikos-ash-wood-bed-with-4-drawer-storage-and-cane-detailing-king-size-teak-finish',
                image: 'cache/data/BALIKOS-BED/Teak Finish/106-750x650.jpg',
                alt: 'Balikos Ash Wood Bed with 4 Drawer Storage and Cane Detailing (King Size, Teak Finish)',
                quantity: 5,
                price: '109989.0000',
                special_price: 68989,
                flat_off: 3000,
                star: 4.7,
                rating: 28,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92709.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92709.png',
              },
              {
                product_id: 92659,
                name: 'Shrutika Premium Mango Wood Bookshelf with Cane Doors (Teak Finish)',
                url: 'product/shrutika-mango-wood-bookshelf-with-cane-accented-closed-doors-teak-finish',
                image:
                  'cache/data/Shrutika Wood Bookshelf/Teak Finish/15-750x650.jpg',
                alt: 'Shrutika Premium Mango Wood Bookshelf with Cane Doors (Teak Finish)',
                quantity: 5,
                price: '64722.0000',
                special_price: 47989,
                flat_off: 0,
                star: 4.8,
                rating: 29,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92659.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92659.png',
              },
              {
                product_id: 92424,
                name: 'Calmora Engineered Wood Bed with Upholstered Headboard and Spacious Box Storage (King Size, Columbian Walnut Finish)',
                url: 'product/calmora-engineered-wood-bed-with-upholstered-headboard-and-spacious-box-storage-king-size-columbian-walnut-finish',
                image:
                  'cache/data/Calmora-Bed/Columbian-Walnut/King-Size/1101-750x650.jpg',
                alt: 'Calmora Engineered Wood Bed with Upholstered Headboard and Spacious Box Storage (King Size, Columbian Walnut Finish)',
                quantity: 5,
                price: '38989.0000',
                special_price: 21989,
                flat_off: 2000,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92424.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92424.png',
              },
              {
                product_id: 92663,
                name: 'Riwaaz Sheesham Wood Wardrobe With Cane Accent (Teak Finish)',
                url: 'product/riwaaz-sheesham-wood-wardrobe-with-cane-accent-teak-finish',
                image:
                  'cache/data/Riwaaz solid wood wardrobe/Teak Finish/69-750x650.jpg',
                alt: 'Riwaaz Sheesham Wood Wardrobe With Cane Accent (Teak Finish)',
                quantity: 5,
                price: '59999.0000',
                special_price: 49989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92663.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92663.png',
              },
              {
                product_id: 92682,
                name: 'Udaya Sheesham Wood Arm Chair (Green Stripe, Teak finish)',
                url: 'product/udaya-sheesham-wood-arm-chair-green-stripe-teak-finish',
                image: 'cache/data/Udaya Lounge Chair/101-750x650.jpg',
                alt: 'Udaya Sheesham Wood Lounge Chair (Green Stripe, Teak finish)',
                quantity: 5,
                price: '39822.0000',
                special_price: 17989,
                flat_off: 1000,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92682.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92682.png',
              },
            ],
          },
        },
        {
          component: 'product-carousel',
          section: {
            title: 'Top-Rated by Indian Homes',
            subtitle: 'Crafted to complement Indian lifestyles',
            cta: {
              id: 13,
              pagetype: 'category',
              label: 'View All',
              href: '/sofa-cum-beds',
            },
            bgColor: null,
            products: [
              {
                product_id: 88282,
                name: 'Lotus Premium Sheesham Wood King Size Bed with Drawer Storage (Honey Finish)',
                url: 'product/lotus-premium-sheesham-wood-bed-with-drawer-storage-king-size-honey-finish',
                image:
                  'cache/data/bed-without-storage/lotus/drawer-storage/honey/new-logo/5-750x650.jpg',
                alt: 'Lotus Premium Sheesham Wood King Size Bed with Drawer Storage (Honey Finish)',
                quantity: 9,
                price: '80788.0000',
                special_price: 55989,
                flat_off: 1000,
                star: 4.5,
                rating: 72,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88282.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88282.png',
              },
              {
                product_id: 89113,
                name: 'Valence 6 Seater Sheesham Wood Quartz Top Dining Table Set (Teak Finish)',
                url: 'product/valence-6-seater-sheesham-wood-quartz-top-dining-table-set-teak-finish',
                image: 'cache/data/dining-set/6-seater/valence/16-750x650.jpg',
                alt: '6 seater dining table online india, dining table designs 6 seater',
                quantity: 5,
                price: '142742.0000',
                special_price: 85989,
                flat_off: 0,
                star: 4.7,
                rating: 47,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/89113.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/89113.png',
              },
              {
                product_id: 61611,
                name: 'Lorenz 3 Seater Sofa (Cotton, Jade Ivory)',
                url: 'product/lorenz-3-seater-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/adrick-3-seater-sofa/product/jade-ivory/103-750x650.jpg',
                alt: 'buy 3 Seater Velvet Fabric Sofa Set online price',
                quantity: 14,
                price: '76342.0000',
                special_price: 45989,
                flat_off: 3000,
                star: 4.8,
                rating: 187,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/61611.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/61611.png',
              },
              {
                product_id: 6149,
                name: 'Feltro Sheesham Wood Sofa Bed With Storage (King Size, Honey Irish Cream)',
                url: 'product/feltro-sofa-cum-bed-honey-finish',
                image:
                  'cache/data/sofa-beds/feltro-sofa-cum-bed/updated/honey/new -IMG /13-750x650.jpg',
                alt: 'Feltro Solid Wood Sofa Bed With Storage | 3 Seater King Size Sofa Cum Bed | Best Sofa Cum Bed Price in India with side pocket storage & 36 Month Warranty',
                quantity: 29,
                price: '60599.0000',
                special_price: 38989,
                flat_off: 6000,
                star: 4.8,
                rating: 1577,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/6149.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/6149.png',
              },
              {
                product_id: 91528,
                name: 'Glide Premium Solid Wood TV Unit with Cane Panel Cabinet (Mango Wood, Teak Finish)',
                url: 'product/glide-premium-mango-wood-tv-unit-with-cane-and-brass-accents-2-drawers-open-shelves-and-cabinet-storage-fits-up-to-75-tv-mid-century-rattan-door-entertainment-cabinet-mango-wood-teak-finish',
                image:
                  'cache/data/Halen-TVunit/Honey-Finish/teak -finish 4legs/5-750x650.jpg',
                alt: 'Glide Mango Wood TV Unit Design with Cane & Brass Accents',
                quantity: 5,
                price: '59999.0000',
                special_price: 29989,
                flat_off: 3000,
                star: 4.5,
                rating: 18,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/91528.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/91528.png',
              },
              {
                product_id: 78051,
                name: 'Oasis L-Shape Left Aligned Sectional Sofa (Cotton, Jade Ivory)',
                url: 'product/oasis-l-shape-left-aligned-sectional-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/oasis-l-shape-sectional-fabric-sofa-cotton-jade-ivory/new-logo/NEW 3D IMG/New Looks /1-750x650.jpg',
                alt: 'Buy L Shaped Sofa Bed with Storage | fabric sofa cum bed | sofa bed | latest sofa design',
                quantity: 19,
                price: '130199.0000',
                special_price: 78989,
                flat_off: 5000,
                star: 4.8,
                rating: 167,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/78051.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/78051.png',
              },
              {
                product_id: 56652,
                name: 'Carolina Lounge Chair (Ginger Bread)',
                url: 'product/carolina-lounge-chair-ginger-bread',
                image:
                  'cache/data/china-furniture/carolina-lounge-chair-brown/brown/Cream/set images/new-logo/1-750x650.jpg',
                alt: 'Wing Chairs For Living Room - Carolina Lounge Chair for Bedroom',
                quantity: 26,
                price: '38162.0000',
                special_price: 21489,
                flat_off: 2500,
                star: 4.9,
                rating: 399,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56652.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56652.png',
              },
              {
                product_id: 45702,
                name: 'Amitava Home Temple (Walnut Finish)',
                url: 'product/amitava-home-temple-walnut-finish',
                image:
                  'cache/data/home-temple/emeric-home-temple/walnut-finish/new-logo/1-750x650.jpg',
                alt: 'mandir for home online, wooden mandir online | wood temple for home | mandir design in home | wooden temple design | puja mandir for home',
                quantity: 5,
                price: '54999.0000',
                special_price: 34989,
                flat_off: 0,
                star: 5,
                rating: 427,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/45702.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/45702.png',
              },
              {
                product_id: 56656,
                name: 'Osbert 3 Seater Curved Sofa (Cotton, Jade Ivory)',
                url: 'product/osbert-3-seater-curved-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/osbert-3-seater-curved-sofa/jade-ivory/new /Osbert-3-Seater-750x650.jpg',
                alt: 'buy Velvet Fabric Sofa Set online price | 3 Seater Sofa Design For Living Room',
                quantity: 23,
                price: '69798.0000',
                special_price: 47989,
                flat_off: 0,
                star: 4.7,
                rating: 365,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56656.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56656.png',
              },
            ],
          },
        },
        {
          component: 'festive-collection',
          section: {
            title: 'Beautify Every Corner with Elegance',
            subtitle: 'Explore timeless pieces for every nook and space',
            tagline: 'UPTO 60% OFF',
            bgColor: '#FFF2F2',
            cta: {
              id: 25,
              pagetype: 'information',
              label: 'View All',
              href: '/home-decors',
            },
            categories: [
              {
                id: 1084,
                pagetype: 'category',
                name: 'Floor Lamps',
                href: '/floor-lamps',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/floor-lamps.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 71,
                pagetype: 'category',
                name: 'Hanging Lights',
                href: '/hanging-lights',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/hanging-lights.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 21,
                pagetype: 'category',
                name: 'Home Temple',
                href: '/home-temple',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/home-temple.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1113,
                pagetype: 'category',
                name: 'Serving Trays',
                href: '/serving-trays',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/serving-trays.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 72,
                pagetype: 'category',
                name: 'Wall Decor',
                href: '/wall-decor',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/wall-decor.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 712,
                pagetype: 'category',
                name: 'Kitchen Racks',
                href: '/kitchen-racks',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/kitchen-racks.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1157,
                pagetype: 'category',
                name: 'Chopping Board',
                href: '/chopping-board',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/chopping-board.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1100,
                pagetype: 'category',
                name: 'Artificial Plants',
                href: '/artificial-plants',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/artificial-plants.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 30,
                pagetype: 'category',
                name: 'Laptop Tables',
                href: '/laptop-tables',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/laptop-tables.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
            ],
          },
        },
        {
          component: 'mid-banners',
          section: [
            {
              id: 674,
              pagetype: 'category',
              name: 'Office Chairs',
              href: '/office-chairs',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/office-chairs.png?v=3800',
              alt: 'woodenstreet - Office Chairs',
            },
            {
              id: 29,
              pagetype: 'category',
              name: 'All Study Tables',
              href: '/all-study-tables',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/all-study-tables.png?v=3800',
              alt: 'woodenstreet - All Study Tables',
            },
            {
              id: 2031,
              pagetype: 'category',
              name: 'Outdoor Sets',
              href: '/outdoor-sets',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/outdoor-sets.png?v=3800',
              alt: 'woodenstreet - Outdoor Sets',
            },
          ],
        },
        {
          component: 'product-video-carousel',
          section: {
            title: 'Stories Behind the Style',
            subtitle: '',
            cta: {
              id: 1976,
              pagetype: 'category',
              label: 'View All',
              href: '/new-arrivals',
            },
            products: [
              {
                product_id: 59451,
                name: 'Danon Lounge Chair (Blue Stripe)',
                url: 'product/danon-lounge-chair-blue-stripe',
                image:
                  'cache/data/wing-chairs/danon-wingback-chair/updated/blue-strip/product/new-logo/1-750x650.jpg',
                alt: 'Accent Chairs For Living Room - Danon Lounge Chair for Bedroom',
                quantity: 5,
                price: '40800.0000',
                special_price: 23989,
                flat_off: 0,
                star: 4.9,
                rating: 277,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/59451.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/59451.png',
              },
              {
                product_id: 92375,
                name: 'Avelis Premium Outdoor Chair with Rattan-Style Weave & PP Durability (Grey)',
                url: 'product/avelis-premium-outdoor-chair-with-rattan-style-weave-pp-durability-grey',
                image: 'cache/data/Avelis Chair/Grey/30-750x650.jpg',
                alt: 'Avelis Premium Outdoor Chair with Rattan-Style Weave & PP Durability (Grey)',
                quantity: 40,
                price: '7800.0000',
                special_price: 4589,
                flat_off: 0,
                star: 5,
                rating: 50,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92375.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92375.png',
              },
              {
                product_id: 57194,
                name: 'Lorenz 3 Seater Sofa (Velvet, Dark Olive Green)',
                url: 'product/lorenz-3-seater-sofa-velvet-dark-olive-green',
                image:
                  'cache/data/fabric-sofa/adrick-3-seater-sofa/product/Dark-olive-green/new-logo/103-750x650.jpg',
                alt: 'buy 3 Seater Sofa Set online price | Fabric sofa design for hall',
                quantity: 5,
                price: '76500.0000',
                special_price: 44989,
                flat_off: 0,
                star: 4.9,
                rating: 162,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/57194.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/57194.png',
              },
              {
                product_id: 92384,
                name: 'Clouda Modern Upholstered Chair in Boucle Fabric (White)',
                url: 'product/clouda-modern-upholstered-chair-in-bookley-fabric-white',
                image: 'cache/data/Clouda Chair/White/9-750x650.jpg',
                alt: 'Clouda Premium Upholstered Chair in Boucle Fabric (White)',
                quantity: 12,
                price: '11400.0000',
                special_price: 5499,
                flat_off: 1190,
                star: 5,
                rating: 50,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92384.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92384.png',
              },
              {
                product_id: 92985,
                name: 'Aranyam European Ash Wood 3 Seater Sofa with Cane Detailing (Fern Petal)',
                url: 'product/aranyam-european-ash-wood-3-seater-sofa-with-cane-detailing-green-upholstery',
                image: 'cache/data/Aranyam Sofa/1-750x650.jpg',
                alt: 'Aranyam European Ash Wood 3 Seater Sofa with Cane Detailing (Fern Petal)',
                quantity: 5,
                price: '124100.0000',
                special_price: 72989,
                flat_off: 0,
                star: 3,
                rating: 145,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92985.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92985.png',
              },
            ],
          },
        },
        {
          component: 'furniture-proposal',
          section: [
            {
              id: 'home-interiors',
              title: 'Home Interiors',
              subtitle: 'Where Moodboards Come Alive',
              startingPrice: {
                label: 'Starting From',
                amount: '₹2.5 Lakh',
              },
              services: ['Kitchen', 'Wardrobe', 'TV Units', 'and more..'],
              modal: {
                title: 'Book a FREE Consultation',
                subtitle:
                  'Schedule a free design consultation with our experts',
                cta: 'Book Now',
              },
              cta: [
                {
                  label: 'Book a FREE Consultation',
                  href: 'consultation-booking',
                },
                {
                  label: 'Know More',
                  href: '/modular-kitchen-designs',
                },
              ],
              hero: {
                image: [
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-interior.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-business.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                ],
              },
              gallery: [
                {
                  name: 'Modular Kitchen',
                  href: '/modular-kitchen-designs',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-kitchen-designs.png',
                  alt: 'Modern modular kitchen design',
                },
                {
                  name: 'Modular Wardrobe',
                  href: '/modular-wardrobe-designs',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-wardrobe-designs.png',
                  alt: 'Organized wardrobe interior',
                },
                {
                  name: 'TV Units Design',
                  href: '/modular-tv-units',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-tv-units.png',
                  alt: 'Contemporary TV unit design',
                },
              ],
            },
          ],
        },
        {
          component: 'category-grid',
          section: {
            title: 'Home Furnishing',
            subtitle: 'Looks Luxe, Feels Cozy',
            bgColor: '#F0F3FF',
            cta: {
              id: 147,
              pagetype: 'information',
              label: 'View All',
              href: '/home-furnishing',
            },
            categories: [
              {
                id: 1151,
                pagetype: 'category',
                name: 'Sofa Covers',
                href: '/sofa-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/sofa-covers.png?v=3800',
                alt: 'Home Furnishings Online Sofa Covers',
                price: 'From ₹749',
              },
              {
                id: 547,
                pagetype: 'category',
                name: 'Cushion Covers',
                href: '/cushion-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/cushion-covers.png?v=3800',
                alt: 'Home Furnishings Online Cushion Covers',
                price: 'From ₹279',
              },
              {
                id: 1543,
                pagetype: 'category',
                name: 'Chair Covers',
                href: '/chair-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/chair-covers.png?v=3800',
                alt: 'Home Furnishings Online Chair Covers',
                price: 'From ₹249',
              },
              {
                id: 1219,
                pagetype: 'category',
                name: 'Mattress Protectors',
                href: '/mattress-protectors',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/mattress-protectors.png?v=3800',
                alt: 'Home Furnishings Online Mattress Protectors',
                price: 'From ₹699',
              },
              {
                id: 566,
                pagetype: 'category',
                name: 'Bed Sheets',
                href: '/bed-sheets',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/bed-sheets.png?v=3800',
                alt: 'Home Furnishings Online Bed Sheets',
                price: 'From ₹399',
              },
              {
                id: 176,
                pagetype: 'category',
                name: 'Carpets & Rugs',
                href: '/rugs-and-carpets',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/rugs-and-carpets.png?v=3800',
                alt: 'Home Furnishings Online Carpets & Rugs',
                price: 'From ₹558',
              },
            ],
          },
        },
        {
          component: 'mid-banners',
          section: [
            {
              id: 21,
              pagetype: 'category',
              name: 'Home Temple',
              href: '/home-temple',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/home-temple.png?v=3800',
              alt: 'woodenstreet - Home Temple',
            },
          ],
        },
        {
          component: 'category-grid',
          section: {
            title: 'Home Decor',
            subtitle: 'Because every detail matters',
            bgColor: '#FFF0F0',
            cta: {
              id: 25,
              pagetype: 'information',
              label: 'View All',
              href: '/home-decors',
            },
            categories: [
              {
                id: 1707,
                pagetype: 'category',
                name: 'Mirrors',
                href: '/mirrors',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/mirrors.png?v=3800',
                alt: 'Home Decor Online Mirrors',
                price: 'From ₹989',
              },
              {
                id: 1168,
                pagetype: 'category',
                name: 'Wall Paintings',
                href: '/wall-paintings',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/wall-paintings.png?v=3800',
                alt: 'Home Decor Online Wall Paintings',
                price: 'From ₹299',
              },
              {
                id: 1113,
                pagetype: 'category',
                name: 'Serving Trays',
                href: '/serving-trays',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/serving-trays.png?v=3800',
                alt: 'Home Decor Online Serving Trays',
                price: 'From ₹323',
              },
              {
                id: 1861,
                pagetype: 'category',
                name: 'Vases',
                href: '/vases',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/vases.png?v=3800',
                alt: 'Home Decor Online Vases',
                price: 'From ₹299',
              },
              {
                id: 80,
                pagetype: 'category',
                name: 'Figurines',
                href: '/figurines',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/figurines.png?v=3800',
                alt: 'Home Decor Online Figurines',
                price: 'From ₹375',
              },
              {
                id: 579,
                pagetype: 'category',
                name: 'Artificial Flowers',
                href: '/artificial-flowers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/artificial-flowers.png?v=3800',
                alt: 'Home Decor Online Artificial Flowers',
                price: 'From ₹119',
              },
            ],
          },
        },
        {
          component: 'furniture-proposal',
          section: [
            {
              id: 'home-interiors',
              title: 'Business Furniture',
              subtitle: 'Solutions for Hotels, Offices & More',
              category: [
                'Hotels Furniture',
                'Restaurant Furniture',
                'Office Furniture',
              ],
              modal: {
                title: 'Book a FREE Consultation',
                subtitle:
                  'Schedule a free design consultation with our experts',
                cta: 'Book Now',
              },
              cta: [
                {
                  label: 'Book a FREE Consultation',
                  href: 'consultation-booking',
                },
                {
                  label: 'Know More',
                  href: '/hotel-furniture',
                },
              ],
              hero: {
                image: [
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-business.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-interior.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                ],
              },
              gallery: [
                {
                  name: 'Hotel Furniture',
                  href: '/hotel-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/hotel-furniture.png',
                  alt: 'Luxury hotel room furniture',
                },
                {
                  name: 'Restaurant Furniture',
                  href: '/restaurant-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/restaurant-furniture.png',
                  alt: 'Modern restaurant dining furniture',
                },
                {
                  name: 'Office Furniture',
                  href: '/office-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/office-furniture.png',
                  alt: 'Contemporary office workspace furniture',
                },
              ],
            },
          ],
        },
        {
          component: 'media-partners',
          section: {
            title: 'Wooden Street In the News',
            description: 'Discover how we’re making headlines',
            image: '/images/home-new1/media-partner-logo.jpg',
            cta: {
              label: 'View All Media',
              href: '/media',
            },
            items: [
              {
                title:
                  'Wooden Street Achieves the Milestone of having Successful 100 Stores',
                label:
                  'Wooden Street, India’s leading omnichannel brand for premium furniture and home décor, is proud to announce the opening of its 100th store in the City of Lakes, Udaipur.',
                href: 'https://www.woodenstreet.com/media',
                image: '/images/home-new1/media-1.jpg',
                alt: 'Woodenstreet Achieves Milestone',
              },
              {
                title:
                  'Wooden Street Diversifies With Penguin Sleep Mattress Brand Launch',
                label:
                  'Home furniture and furnishing brand Wooden Street has announced the launch of its new in-house vertical, Penguin Sleep, marking the brand’s entry into the sleep solutions segment.',
                href: 'https://www.woodenstreet.com/media',
                image: '/images/home-new1/media-2.jpg',
                alt: 'Penguin Sleep Mattress Brand Launch',
              },
            ],
          },
        },
        {
          component: 'customer-reviews',
          section: {
            title: 'Their Words, Our Pride',
            description: 'Hear It From Our Happy Customers',
            cta: {
              label: 'View All',
              href: '/customer-stories',
            },
            items: [
              {
                userInfo: 'Mr. Manish Gadhvi',
                city: 'Bengaluru',
                rating: 4,
                title: 'Mr. Manish Gadhvi, CEO of Funds India in B2B Design',
                video: 'eD0ZIy1xxYE',
                image:
                  'https://i.ytimg.com/vi/eD0ZIy1xxYE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCm_ouydrDceq1kro9kLP5uoUY-IA',
                alt: 'Office Interior furniture online India',
                testimonial:
                  'Mr. Manish Gadhvi, CEO of Funds India in B2B Design, was looking for office furniture that doesn’t give the traditional boring vibes. And here, he got the desired fun-filled, vibrant office furniture. Impressed by the modern appeal and comfort of every piece, he also liked the coordination, delivery, and overall services of our team.',
              },
              {
                userInfo: 'Ms. Aarti Rajendra Shetty',
                city: 'Bengaluru',
                rating: 5,
                title: 'Model Flat Furnished by Ms. Aarti Rajendra Shetty',
                video: '6D88bEsJ_vU',
                image:
                  'https://i.ytimg.com/vi/6D88bEsJ_vU/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCB5ciLXV7-PlLOF8DLnZ74R1B74g',
                alt: 'Wooden Furniture Online India',
                testimonial:
                  'Ms. Aarti Rajendra Shetty furnished the model flat of ‘Disha Pursuit of Elements’. From living room to master bedroom, green room to guest bedroom, every room was decorated and styled with our exclusive furniture collection. She was impressed by the design elements and the overall comfort of every piece.',
              },
              {
                userInfo: 'Mr. Sudheer KK and Sreedevi Madhavan',
                city: 'Bengaluru',
                rating: 4,
                title:
                  'Delightful Shopping Experience by Mr. Sudheer KK and Sreedevi Madhavan',
                video: 'VKJC6i-_nxE',
                image:
                  'https://i.ytimg.com/vi/VKJC6i-_nxE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBMvps00yXQmg8ic7bAoirJEz99Cw',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'Mr. Sudheer Kumar KK and Sreedevi Madhavan, after visiting our showroom, liked our collection in just one glance. Since they chose to buy from us, they were delighted with their entire shopping experience. The services of our team and their assistance in home decor were loved by them.',
              },
              {
                userInfo: 'Mr. and Mrs. Karlekar',
                city: 'Bengaluru',
                rating: 4,
                title: 'Furniture Shopping by Mr. and Mrs. Karlekar',
                video: '5VSS9dXwBD4',
                image:
                  'https://i.ytimg.com/vi/5VSS9dXwBD4/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD0m3qyq6-ZrlHXXYA60D8tNDth3A',
                alt: 'wooden study table',
                testimonial:
                  'The moment Mr. and Mrs. Karlekar walked into the store, they instantly fell in love with the sofa set. To furnish their living room, they also bought an accent chair and bench, which they loved due to their design and functionality. Moreover, the extendable dining table set was the perfect space-savvy purchase for them.',
              },
              {
                userInfo: 'Mr. Prashant Joseph and Mrs. Clara Kurian',
                city: 'Bengaluru',
                rating: 5,
                title:
                  'Furniture Shopping by Mr. Prashant Joseph and Mrs. Clara Kurian',
                video: 'temX3SPOkiE',
                image:
                  'https://i.ytimg.com/vi/temX3SPOkiE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLABjSbpj-jeLm82UfEiweMHgRN34Q',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'Mr. Prashant Joseph and Mrs. Clara Kurian enjoyed shopping with us due to our exclusive and trendy furniture. What they loved the most is our functional and space-efficient furniture that created a whole complementary look in the dining room, living room, and bedroom. From finish to material, every element made their purchase exceptional.',
              },
              {
                userInfo: 'Mr. Vivek and Mrs. Jigyasa Agrawal',
                city: 'Bengaluru',
                rating: 5,
                title:
                  'Furniture Shopping by Mr. Vivek and Mrs. Jigyasa Agrawal',
                video: 'jEBQLH_aq6Q',
                image:
                  'https://i.ytimg.com/vi/jEBQLH_aq6Q/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBmxrV4_20uxt3hpfECSUGNKk3Tzw',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'With our interior design services, Mr. and Mrs. Agrawal were mesmerized; right from the entrance, you can see how beautifully we transformed their living room, master bedroom, modular kitchen, and kids bedroom. Be it lighting, color grading, functionality, and design, each element came together to create a space they truly adored.',
              },
              {
                userInfo: 'Mr. Shravanth and Mrs. Swarnlata',
                city: 'Bengaluru',
                rating: 4,
                title: 'Furniture Shopping by Mr. Shravanth and Mrs. Swarnlata',
                video: 'D6tpe1M4mqY',
                image:
                  'https://i.ytimg.com/vi/D6tpe1M4mqY/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBJXvmAk8guo2bwQR7WCp7Vve3ZcA',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'For Mr. Shravanth and Mrs. Swarnlata, each item was thoughtfully designed with child-friendly, rounded edges, ensuring safety for everyone while maintaining a classy look. According to them, every single detail was perfect, and they were thrilled with the seamless blend of style and safety in their home.',
              },
            ],
          },
        },
        {
          component: 'recently-viewed',
          section: {},
        },
        {
          component: 'category-info-footer',
          section:
            "&lt;div class=&quot;homeText&quot;&gt;&lt;h2&gt;Buy Furniture Online at Wooden Street- India's One-Stop Solution for All Your Needs&lt;/h2&gt;&lt;p&gt;A home is the most relaxing place in our life, and the furniture brings comfort to our home. Whether you want to furnish your new home or give your existing decor a new makeover, get every type of wooden furniture online in India that perfectly blends with your home decor with Wooden Street. At Wooden Street, we provide a vast collection of ready-made and customized &lt;a href=&quot;/solid-wood-furniture&quot;&gt;solid wood furniture&lt;/a&gt; online. Since 2015, Wooden Street has been serving its customers with an exciting range of home furniture products like &lt;a href=&quot;/sofa-sets&quot;&gt;sofa set&lt;/a&gt;, coffee tables, wardrobes, and dining tables, all crafted from premium-quality materials. You can also explore our exclusive home decor range, including wall art, photo frames, indoor plants, tableware, glassware, kitchen organizers, and many more. Whether classy or minimalist, we offer you a massive variety of online furniture. Our various designs, dimensions, colors, and finish options make us one of India's best online furniture sites. From modern to traditional styles, contemporary to industrial ones, we provide every type of modern furniture online to match your home needs. Our craftsmen know your home furniture preference; thus, our website curates furniture of different sizes, whether space-saving or huge. Take a pick from our exquisite collection of home furniture online or get it customized as per your requirements; everything is possible at Wooden Street.&lt;/p&gt;&lt;h2&gt;Check out Various Furniture Materials Available at Wooden Street&lt;/h2&gt;&lt;p&gt;At Wooden Street, one can find a range of furniture materials in our collection. Each type of material, be it wood or metal, has its own distinctive beauty and quality. Here, we have a list of furniture materials from which you can pick the best one that blends in with your needs and comfort:&amp;nbsp;&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Sheesham Wood&lt;/h3&gt; Sheesham is a type of Indian rosewood that is a trendy pick for home furniture. It is very dense and strong, making it ideal for pieces that need high strength. Sheesham wood has a deep reddish-brown color with darker streaks all over the surface. Because of its sophisticated look, it is often used for bedroom and office furniture. Sheesham furniture can be left unfinished or stained to create a unique appearance. Due to its durability, traditional Indian furniture is mostly made from sheesham wood.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Mango Wood&lt;/h3&gt; Mango wood is another popular choice for furniture in India. It is a hardwood known for its strength and density. It is often used for heavy furniture, such as cabinets or wardrobes. Mango wood has a light-colored appearance and beautiful grain patterns. Mango furniture is often finished with a light stain to reveal its natural beauty. At Wooden Street, you can find the most unique designs of wooden furniture crafted with mango wood in our collection.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Teak Wood&lt;/h3&gt; Teak is the most popular type of wood for furniture in India. It is known for its durability and natural resistance to moisture and decay. Due to its durability, teak furniture is perfect for indoor and outdoor use. It has a beautiful golden brown appearance that gets deeper if left untreated. At Wooden Street, you can find the most attractive and sophisticated furniture designs crafted with teak wood. You can also find our teak wood furniture pieces blended with brass and rattan cane, offering a unique appearance.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Engineered Wood&lt;/h3&gt; If you enjoy the sleekness that comes with simplicity, engineered wood will be the right choice for your home. They are versatile and neat and blend style and comfort while fitting into your budget. Engineered wood is perfect for giving your home a comfortable and functional makeover. So, if you are looking for an economical way to upgrade your sleeping space, look no further than engineered wood furniture!&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Ash Wood&lt;/h3&gt; Ash wood is known for its strength, flexibility, and timeless appeal. With a smooth texture and light color tone, this can bring a sense of warmth and elegance to furniture. Known for its durability, ash wood is genrally used for crafting stylish chairs, tables, as well as cabinets. At Wooden Street, our ash wood collection reflects refined craftsmanship, blending natural beauty with modern design for furniture that lasts through years of use.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Select from the Wide Range of Furniture Online at Wooden Street&lt;/h2&gt;&lt;p&gt;Keeping up with the needs of modern homes, we design artistic wooden furniture units with various functional features. Not only do they offer you comfort, but they also give a complete makeover to your spaces. Just like a home is crafted with different rooms, our furniture collection is also curated with furniture for different rooms, such as:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Living Room&lt;/h3&gt; The Living Room is the heart of our home. So, decorating it with attractive furniture designs that capture everyone's sight is essential. At Wooden Street, you will find a wonderful collection of breathtaking pieces perfect for styling the living room. Whether you are looking for chairs, such as lounge chairs, rocking chairs, sofa chairs, folding chairs, or &lt;a href=&quot;/recliners&quot; target=&quot;_blank&quot;&gt;recliner&lt;/a&gt;, you name it, and we have it in our collection. Our extensive collection of living room furniture online offers wide range of sofa, fabric sofa, center and &lt;a href=&quot;/coffee-tables&quot;&gt;coffee table for living room&lt;/a&gt;, couches, bookshelves, &lt;a href=&quot;/rugs-and-carpets&quot;&gt;carpets&lt;/a&gt;, artificial flowers, wall shelves, and many more designer furniture. Additionally, our stylish &lt;a href=&quot;/tv-units&quot;&gt;TV units&lt;/a&gt; and &lt;a href=&quot;/sofa-cum-beds&quot;&gt;Sofa Cum Bed&lt;/a&gt; are a perfect fit for any living room, providing both functionality and aesthetic appeal.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Bedroom&lt;/h3&gt; Everyone needs a comfortable bedroom. Who doesn't want a bed that is utterly comfortable and looks ravishing at the same time? We have all the furniture you need for a well-equipped bedroom, like a bed with storage, &lt;a href=&quot;/single-beds&quot; target=&quot;_blank&quot;&gt;single bed&lt;/a&gt;, &lt;a href=&quot;/double-beds&quot; target=&quot;_blank&quot;&gt;double bed&lt;/a&gt;, &lt;a href=&quot;/divan-beds&quot; target=&quot;_blank&quot;&gt;divan bed&lt;/a&gt;, &lt;a href=&quot;/dressing-tables&quot; target=&quot;_blank&quot;&gt;dressing table&lt;/a&gt;, &lt;a href=&quot;/bunk-beds&quot; target=&quot;_blank&quot;&gt;bunk bed&lt;/a&gt;, and &lt;a href=&quot;/wardrobes&quot; target=&quot;_blank&quot;&gt;Wardrobe&lt;/a&gt;. Wooden Street is your one-stop destination if you are looking to &lt;a href=&quot;/beds&quot; target=&quot;_blank&quot;&gt;buy a bed online&lt;/a&gt;. Do not forget the other accessories, such as &lt;a href=&quot;/mattress-online&quot; target=&quot;_blank&quot;&gt;mattresses&lt;/a&gt; and &lt;a href=&quot;/cushions&quot;&gt;cushions&lt;/a&gt;.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Dining Room&lt;/h3&gt; A happy meal time can be relished in the dining area of the house. A room occupied with a chic &lt;a href=&quot;/dining-tables&quot; target=&quot;_blank&quot;&gt;dining table&lt;/a&gt;, &lt;a href=&quot;/dining-chairs&quot; target=&quot;_blank&quot;&gt;dining chairs&lt;/a&gt;, &lt;a href=&quot;/kitchen-cabinets&quot; target=&quot;_blank&quot;&gt;kitchen cabinets&lt;/a&gt;, &lt;a href=&quot;/crockery-units&quot; target=&quot;_blank&quot;&gt;crockery units&lt;/a&gt;, wooden trays, &lt;a href=&quot;/folding-dining-table-sets&quot; target=&quot;_blank&quot;&gt;folding dining tables&lt;/a&gt;, and sideboards makes it a complete one for a perfect wine and dine. So, when it comes to meals, Wooden Street is ready to make them complete.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Study Room&lt;/h3&gt; An exclusive range of study room furniture is available at Wooden Street for your determined and unending study sessions. Here, you will get furniture that complies with your needs without acquiring much space. To make your study sessions fun, We have multifunctional furniture pieces, like &lt;a href=&quot;/folding-study-table&quot; target=&quot;_blank&quot;&gt;foldable study tables&lt;/a&gt;, &lt;a href=&quot;/bookshelves&quot; target=&quot;_blank&quot;&gt;bookshelves&lt;/a&gt;, and &lt;a href=&quot;/computer-tables&quot; target=&quot;_blank&quot;&gt;computer tables&lt;/a&gt;. Transform your study room with our versatile range of &lt;a href=&quot;/study-tables&quot;&gt;study table&lt;/a&gt; and &lt;a href=&quot;/study-chairs&quot;&gt;study chairs&lt;/a&gt;, designed for comfort and productivity.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Kids Room&lt;/h3&gt; Even your kid's room must be well-decorated with vibrant and attractive pieces. With our wide range of kid's furniture, such as &lt;a href=&quot;/kids-beds&quot; target=&quot;_blank&quot;&gt;kids bed&lt;/a&gt;, wardrobes, and study tables, you can get the perfect designs to bring a vibrant charm to your little one's room. Shopping for your kid's room won't be a tedious task, as you will find a complete range of exclusive modern furniture for kids only at Wooden Street.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Office Furniture&lt;/h3&gt; Every piece of furniture is versatile enough to be used anywhere around your house as you like, but that's not the case with office furniture. Our office furniture would be perfect for showcasing the utmost functionality and versatility with its ergonomic and multi-functional design. We have different types of office furniture that would make the most of your workspace in terms of comfort and functionality. Get an exclusive range of &lt;a href=&quot;/office-chairs&quot;&gt;office chairs&lt;/a&gt;, &lt;a href=&quot;/office-tables&quot;&gt;office tables&lt;/a&gt;, &lt;a href=&quot;/computer-chairs&quot;&gt;computer chair&lt;/a&gt;, &lt;a href=&quot;/executive-chair&quot;&gt;executive chair&lt;/a&gt;, &lt;a href=&quot;/ergonomic-chair&quot;&gt;ergonomic chair&lt;/a&gt;, &lt;a href=&quot;/revolving-chair&quot;&gt;revolving chair&lt;/a&gt;, and &lt;a href=&quot;/office-sofas&quot;&gt;office sofa&lt;/a&gt; from Wooden Street to make your office spaces more functional and fun.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Outdoor Furniture&lt;/h3&gt; Not just your home, but your patios and garden need furniture, too. Wooden Street has an exclusive range of outdoor and garden furniture, including planters, outdoor tables, outdoor chairs, and swing chairs. Additionally, you can also get pet houses on our website.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Decor&lt;/h3&gt; Some sparks are still missing after selecting the right furniture online, which can be added to our &lt;a href=&quot;/home-decors&quot;&gt;home decor&lt;/a&gt; items. Whether showing your beautiful moments, spreading natural vibes, serving your guests, or brightening your home, options like photo frames, indoor plants, tableware, lamps, &lt;a href=&quot;/wall-mirrors&quot; target=&quot;_blank&quot;&gt;wall mirrors,&lt;/a&gt; and many more await you. You can also browse our new &lt;a href=&quot;/gift&quot;&gt;gifts&lt;/a&gt; section at our website and furniture stores in India.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Entryway &amp;amp; Foyer&lt;/h3&gt; Entryways &amp;amp; foyer are essential areas of any house. They play a significant role in setting an environment or aura for your home. For casting a notable ‘first impression’ of your home décor, you can explore a wide range of entryway furniture on Wooden Street. Here, you can find a lot of attractive &lt;a href=&quot;/shoe-racks&quot;&gt;shoe rack&lt;/a&gt;, benches, and console tables that reflect your foyer's organized and elegant look.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Restaurant Furniture&lt;/h3&gt; Besides &lt;strong&gt;house furniture&lt;/strong&gt;, we also deal with commercial units. The entire restaurant unit, such as the hotel table, hotel chairs, bar stool, bar trolley, kitchen racks, and hotel beds, is available here for you to choose from. Whether single or bulk, get affordable prices for all the restaurant furniture at our store and furniture websites.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Explore Different Products at Wooden Street for Your Home Haven&lt;/h2&gt;&lt;p&gt;Wooden Street houses an extensive range of home furniture and furnishings in various designs to meet everyone's taste in home decor. You can understand our designs ' diversity once you visit our furniture store or check our website. Here's a list of categories that you can explore at our furniture stores and website:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Furniture&lt;/h3&gt; Whether for home, office, or hotel, Wooden Street has every kind of furniture online to offer your space functional beauty and usability. From fabric sofa sets to spacious wooden cabinets, you name it, and we are sure to offer you the best from our website. Please scroll up to explore our high-quality and affordable range of furniture from India's finest online furniture stores.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Decor&lt;/h3&gt; By visiting our furniture stores or checking out our website, you can explore how elegantly our home decor can bring a beautiful change to your space while on a budget. From aesthetic wall decor to vibrant indoor planters, there is a lot you can do minimally to make your space look luxurious while keeping the view subtle. Our home decor items can add functionality and charm by pairing them up with your house furniture. Whether showing your beautiful moments, spreading natural vibes, serving your guests, or brightening your home, options like photo frames, indoor plants, tableware, lamps, wall mirrors, and many more things await you. You can also browse our new gifts section on our website and at furniture stores in India.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Furnishing&lt;/h3&gt; At Wooden Street, you can find the most luxurious and finest quality furnishings. We have many options to explore from velvety curtains to unique cushion covers. Our attractive furnishing items can help you decorate your space according to your preferences without blowing your budget.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Lamps and Lights&lt;/h3&gt; Lighting is crucial in creating a comforting and engaging ambiance for your space. Choosing the right type of lighting can be tough, but with our wide range of attractive lamps and lighting, one can easily find what they are looking for. From lamps to chandeliers to designer indoor lights, there is a lot you can do to create drama and depth for your home with our wide range of lamps and lights.;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Outdoor Furniture&lt;/h3&gt; If you have an outdoor space like a garden, backyard, or balcony, there are many ways to make it feel fresh, comfortable, and stylish. Wooden Street has the most affordable and durable outdoor furniture and decor items. We have various options, such as outdoor chairs, tables, and swings, to help you create a designer ambiance for your outdoor retreats.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Mattresses&lt;/h3&gt; Like any other furniture, mattresses are a crucial investment that will serve you long. At Wooden Street, you will find the best mattresses and top-quality brands,  including options like &lt;a href=&quot;/foldable-mattresses&quot;&gt;foldable mattress&lt;/a&gt; and &lt;a href=&quot;/latex-mattress&quot;&gt;latex mattress&lt;/a&gt;, ensuring the finest comfort for your relaxed sleeping experience. We offer the finest comfort for your relaxed sleeping experience, making us one of India's best online furniture sites. &lt;/li&gt;&lt;li&gt;&lt;h3&gt;Modular Kitchen&lt;/h3&gt; Modular convenience is the need of the hour. Do you know which part of the house is best to modify completely for smooth convenience and spacious storage? A kitchen! Investing in a modular kitchen design is the best decision to double the beauty and utility of your space. Whatever requirements you have, Wooden Street is ready to align with your modular needs and our modular kitchen designs.&amp;nbsp;&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Different Types of Fabric Available for Upholstery at Wooden Street&lt;/h2&gt;&lt;p&gt;Wooden Street believes in providing the best quality upholstery for your furniture. When selecting the perfect fabric to add extra comfort and style to your home furniture, we offer a wide range of options to cater to your preferences. Here are some of the different types of upholstery fabrics available at Wooden Street:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Cotton Fabric&lt;br&gt;&lt;/strong&gt;Firstly, we have the classic Cotton fabric. This material is known for its durability and ease of maintenance. Cotton is a natural fiber, perfect for households with pets or children. It is also an eco-friendly option, as it is biodegradable and renewable. Our cotton fabric comes in various colors, textures, and prints, ensuring you find the perfect match for your decor style and taste.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Velvet Fabric&lt;br&gt;&lt;/strong&gt;Next, we have the luxurious Velvet fabric. This soft and plush fabric is perfect for adding an element of luxury and elegance to your space. It is a popular choice for formal living rooms or elegant bedrooms. Our velvet fabric furniture comes in a range of jewel tones and neutral hues to create a glamorous and inviting space.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Leatherette Fabric&lt;br&gt;&lt;/strong&gt;Leatherette Fabric is a perfect pick for those who love the look of leather but want an affordable and sustainable option. It is durable and easy to clean, making it a practical choice for high-traffic areas. Our leatherette fabric comes in various colors, including classic black and brown, and more vibrant shades like red and blue.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Things to Consider Before Buying Furniture Online&lt;/h2&gt;&lt;p&gt;Are you looking for a furniture change in your home decor? It is essential to consider various factors before making a decision. Buying furniture online can be a convenient and rewarding experience if you consider these factors before buying:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Material&lt;/strong&gt; Check the product description to understand the material used in the furniture. Look for the product overview to learn about the quality of craftsmanship, durability, and finishes.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Design&lt;/strong&gt;: Choose the perfect design that complements your existing decor and fits your style. Look for product images displayed on the website. You can also check the customer reviews to understand the furniture design better.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Color&lt;/strong&gt;: Color is an essential factor to consider when purchasing home furniture online. Pick a color elegantly suits your home's aesthetics according to your decor style. Look for detailed images of the furniture you want to buy to understand the color combinations better.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Size&lt;/strong&gt;: Before buying your desired furniture online, you should look for measurements provided by the seller. Also, consider the space you want your furniture to fit in your home and the dimensions of your doorways, staircases, and hallways for easy delivery and assembly.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Price&lt;/strong&gt;: Keep a balance between the quality and price of the furniture you want to buy. You can use sales, discounts, and promotions at festivals and occasions. Remember, price is essential, so ensure you get a fair deal.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Reviews&lt;/strong&gt;: It is a valuable source of information when purchasing furniture online. The real-life experiences of customers regarding the quality, comfort, durability, and assembly process can be helpful.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Warranty&lt;/strong&gt;: Determine whether the warranty offers repair, replacement, or a refund. It would help if you understood what the warranty covers, so be sure to ask about this when you buy furniture online.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Payment&lt;/strong&gt;: Please ensure that the website uses secure payment methods before paying for your furniture online. It should protect your financial information, and you should double-check your order details before making any payments.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;How to Care and Clean Your Furniture to Make It Last Long?&lt;/h2&gt;&lt;p&gt;There are a few key things that you need to consider to keep your home furniture looking its best.&lt;/p&gt;&lt;ol&gt;&lt;li&gt;First, dust your furniture regularly with a soft, clean cloth. You can also use a vacuum with a soft brush attachment on a low setting to remove any dust that's hard to reach.&lt;/li&gt;&lt;li&gt;Next, once or twice a month, you will want to give your furniture a more thorough cleaning. You can do this by mixing water and white vinegar equally in a spray bottle and lightly misting it on the surface of your furniture. Wipe it down with a clean, dry cloth afterward.&lt;/li&gt;&lt;li&gt;To protect your furniture from scratches and everyday wear and tear, consider investing in felt pads for the feet of chairs and tables. You can find these at your nearest hardware store. Peel off the adhesive backing and stick it to the bottoms of your furniture legs.&lt;/li&gt;&lt;li&gt;You can also call for professional services to inspect your furniture completely. This will help you maintain your &lt;strong&gt;house furniture&lt;/strong&gt; effectively and reliably.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Why Investing in High-Quality Furniture Matters?&lt;/h2&gt;&lt;p&gt;When investing in furniture online, it is essential to choose from high-quality options that can make various aspects of your life easier. Wooden Street stands out in the crowd because it continues to serve its sole purpose over time, i.e., to deliver premium quality and a diverse range of products. Here's why investing in our premium furniture online matters:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Durability and Functionality&lt;br&gt;&lt;/strong&gt;Durability is critical when buying furniture online because it ensures a longer lifespan, cost efficiency, and effective performance. Wooden Street, being the best online furniture shopping platform, extends beyond basic functionality. We believe in shaping the overall quality of living or working spaces by influencing aesthetics and offering long-term economic and emotional benefits.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Comfort and Style&lt;br&gt;&lt;/strong&gt;Investing in online home furniture that combines comfort and style contributes to a more pleasant lifestyle and promotes relaxation and productivity. Wooden Street presents various furniture and furnishings in various designs to meet every taste. If you are also searching for the ‘best furniture shop near me’, head towards our convenience stores for a comfortable shopping experience.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Low Maintenance Cost&lt;br&gt;&lt;/strong&gt;Although furniture may initially seem expensive, it often pays off in the long run. You must select well-designed, durable furniture that ensures a positive and hassle-free user experience. Wooden Street provides home furniture online with timeless designs that prevent the need for frequent updates and renovations. Our furniture serves a functional purpose by providing overall satisfaction.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Long-Term and Cost Saving&amp;nbsp;&lt;br&gt;&lt;/strong&gt;Buying furniture online is a one-time investment that provides daily comfort and timeless elegance. Home decor somehow reflects your style and tastes. So, to give your home durable furniture that maintains its structural integrity over time, invest in furniture that offers lasting durability.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Wooden Street Experience Stores: Spot Our Presence PAN INDIA&lt;/h2&gt;&lt;p&gt;Wooden Street aims to reach every nook and corner of India by providing the finest quality furniture and decor at a valuable price. We have &lt;strong&gt;100+ experience stores&lt;/strong&gt; all over India and are sure to double the count soon.&lt;/p&gt;&lt;p&gt;Quality and design diversity are difficult to find in India while furniture shopping. It's a tough call to rely on just any brand. Wooden Street stands out from the crowd because of its experience and expertise in furniture design. Wooden Street aims to restore India to a place where natural resources are provided for all.&lt;/p&gt;&lt;p&gt;Having natural essence in your home helps you appreciate the time you enjoy living. Hence, our wooden furniture has been crafted with the utmost minimalism and sturdiness to help you sustain it for a long time. The Wooden Street furniture store or website offers a wide range of affordable furniture designs crafted with premium quality material. We miss out on nothing, so visit us by searching for the best furniture shop near me, and we are sure to pop up on your list. Our website is also great for exploring what we have for you! From furniture to furnishings to home decor, we have it all!&amp;nbsp;&lt;/p&gt;&lt;h2&gt;Buy Amazing Furniture Online at Affordable Prices from Wooden Street&lt;/h2&gt;&lt;p&gt;Buying home furniture online that is high quality and affordable is a difficult task. Many people think it's a considerable investment and settle up with what they have. Wooden Street understands this and ensures no one will be disappointed at India's finest furniture online store. Browse any category, either the living room, dining room, bedroom, study room, outdoor furniture, or even home furnishings, and we will offer premium quality home furniture at reasonable prices. Trust us with your furniture styles and preferences, and buy beautiful furniture online at Wooden Street without worrying about the prices. Our seasonal discounts and deals add affordability to your purchase, ensuring you get the best value-for-money furniture for your home.&lt;/p&gt; &lt;/div&gt;",
        },
      ],
      desktop: [
        {
          component: 'hero-swiper',
          section: {
            main: [
              {
                id: 12,
                pagetype: 'category',
                name: 'Christmas Sale',
                href: '/weekend-deals',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/wooden-sofa.png?v=31800@',
                alt: 'Online Furniture Shopping Website',
              },
              {
                id: 5348,
                pagetype: 'category',
                name: 'Beds',
                href: '/all-beds',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/all-beds.png?v=3800@',
                alt: 'Online Furniture Store | Furniture Shop Near Me',
              },
              {
                id: 13,
                pagetype: 'category',
                name: 'Sofa Cum Beds',
                href: '/sofa-cum-beds',
                image:
                  'data/ws-nextjs/homenew-production/shop-by-categories/sofacumbeds.jpeg?v=3800@',
                alt: 'Buy Sofa Cum Beds Online',
              },

              {
                id: 47,
                pagetype: 'category',
                name: '6 Seater Dining',
                href: '/6-seater-dining-table-sets',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/6-seater-dining-table-sets.png?v=3800@',
                alt: 'Buy Furniture Online in India',
              },
              {
                id: 11,
                pagetype: 'category',
                name: 'Fabric Sofas',
                href: '/fabric-sofas',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/fabric-sofas.png?v=3800@',
                alt: 'Online Furniture Store | Furniture Shop Near Me',
              },
              {
                id: 25,
                pagetype: 'category',
                name: 'Coffee Tables',
                href: '/coffee-tables',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/coffee-tables.png?v=3800@',
                alt: 'Buy Furniture Online',
              },

              {
                id: 36,
                pagetype: 'category',
                name: 'Lounge Chairs',
                href: '/lounge-chairs',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/lounge-chairs.png?v=3800@',
                alt: 'Buy Online Furniture in India',
              },
              {
                id: 29,
                pagetype: 'category',
                name: 'All Study Tables',
                href: '/all-study-tables',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/all-study-tables.png?v=3800@',
                alt: 'Buy Furniture Online',
              },
              {
                id: 21,
                pagetype: 'category',
                name: 'Outdoor Furniture',
                href: '/outdoor-furniture',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/main/outdoor-furniture.jpg?v=3800@',
                alt: 'Buy Furniture Online',
              },
            ],
            side: [
              {
                id: 13,
                pagetype: 'category',
                name: 'Deal Of The Day',
                href: '/product/feltro-sofa-cum-bed-honey-finish',
                image:
                  'data/ws-nextjs/homenew-production/weekendsale/sofa-banner-m.jpg',
                alt: 'Online Furniture',
              },
              {
                id: 548,
                pagetype: 'category',
                name: 'Mattresses',
                href: '/mattress-online',
                image:
                  'data/ws-nextjs/homenew-production/hero-swiper/side/mattress-online.png?v=3800',
                alt: 'Buy Online Furniture in India',
              },
            ],
          },
        },
        {
          component: 'usp-strip',
          section: {
            banks: [
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/hdfc-bank-1.png?v=3800@',
                alt: 'Hdfc Offer',
              },
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/no-cost-emi.png?v=3800',
                alt: 'No Cost Emi',
              },
              {
                image:
                  'data/ws-nextjs/homenew-production/bank-offers/store-offer-new11.png?v=3800',
                alt: 'Store Offer',
              },
            ],
            usps: [
              {
                image: 'data/ws-nextjs/homenew-production/usps/customers.png',
                text: '20 Lakh+ Customers',
                alt: '20 Lakh+ Customers Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/delivery.png',
                text: 'Free <br/> Delivery',
                alt: 'Free Delivery & Installation Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/warranty.png',
                text: 'Best <br/> Warranty*',
                alt: 'Best Warranty* Icon',
              },
              {
                image: 'data/ws-nextjs/homenew-production/usps/stores.png',
                text: '15 Lakh sq. ft. Mfg. Unit',
                alt: 'Mfg. Unit Icon',
              },
            ],
          },
        },
        {
          component: 'store-banner',
          section: {
            storeimage: [
              {
                image:
                  'data/ws-nextjs/homenew-production/data/ws-nextjs/homenew-production/discount-strip.png?v=3800',
                alt: 'Discount',
              },
            ],
          },
        },
        {
          component: 'shop-by-categories',
          section: {
            title: 'Shop By Categories',
            headingtag: '2',
            subtitle: '',
            items: [
              {
                tabName: 'All',
                items: [
                  {
                    id: 1688,
                    pagetype: 'category',
                    name: 'Sofas',
                    href: '/sofa',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa.png?v=3800',
                    alt: 'Buy Sofas Online',
                  },
                  {
                    id: 5348,
                    pagetype: 'category',
                    name: 'Beds',
                    href: '/all-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-beds.png?v=3800',
                    alt: 'Buy Beds Online',
                  },
                  {
                    id: 44,
                    pagetype: 'category',
                    name: 'Dining',
                    href: '/all-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-dining-table-sets.jpg',
                    alt: 'Buy Dining Online',
                  },
                  {
                    id: 17,
                    pagetype: 'category',
                    name: 'TV Units',
                    href: '/tv-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/tv-units.jpg',
                    alt: 'Buy TV Units Online',
                  },
                  {
                    id: 25,
                    pagetype: 'category',
                    name: 'Coffee Tables',
                    href: '/coffee-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/coffee-tables.png?v=3800',
                    alt: 'Buy Coffee Tables Online',
                  },
                  {
                    id: 54,
                    pagetype: 'category',
                    name: 'Cabinets',
                    href: '/cabinet-sideboards',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cabinet-sideboards.jpg?v=1',
                    alt: 'Buy Cabinets Online',
                  },
                  {
                    id: 548,
                    pagetype: 'category',
                    name: 'Mattresses',
                    href: '/mattress-online',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-online.png?v=3800',
                    alt: 'Buy Mattresses Online',
                  },
                  {
                    id: 91,
                    pagetype: 'category',
                    name: 'Wardrobes',
                    href: '/wardrobes',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wardrobes.jpg',
                    alt: 'Buy Wardrobes Online',
                  },
                  {
                    id: 13,
                    pagetype: 'category',
                    name: 'Sofa Cum Bed',
                    href: '/sofa-cum-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-cum-beds.jpg',
                    alt: 'Buy Sofa Cum Bed Online',
                  },
                  {
                    id: 22,
                    pagetype: 'category',
                    name: 'Bookshelves',
                    href: '/bookshelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bookshelves.jpg',
                    alt: 'Buy Bookshelves Online',
                  },
                  {
                    id: 29,
                    pagetype: 'category',
                    name: 'All Study Tables',
                    href: '/all-study-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/all-study-tables.jpg',
                    alt: 'Buy All Study Tables Online',
                  },
                  {
                    id: 147,
                    pagetype: 'information',
                    name: 'Home Furnishing',
                    href: '/home-furnishing',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/home-furnishing.png?v=3800',
                    alt: 'Buy Home Furnishing Online',
                  },
                ],
              },
              {
                tabName: 'Living',
                items: [
                  {
                    id: 30,
                    pagetype: 'information',
                    name: 'Sofa Sets',
                    href: '/sofa-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-sets.png?v=3800',
                    alt: 'Buy Sofa Sets Online',
                  },
                  {
                    id: 25,
                    pagetype: 'category',
                    name: 'Coffee Tables',
                    href: '/coffee-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/coffee-tables.png?v=3800',
                    alt: 'Buy Coffee Tables Online',
                  },
                  {
                    id: 17,
                    pagetype: 'category',
                    name: 'TV Units',
                    href: '/tv-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/tv-units.png?v=3800',
                    alt: 'Buy TV Units Online',
                  },
                  {
                    id: 36,
                    pagetype: 'category',
                    name: 'Lounge Chairs',
                    href: '/lounge-chairs',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/lounge-chairs.png?v=3800',
                    alt: 'Buy Lounge Chairs Online',
                  },
                  {
                    id: 135,
                    pagetype: 'category',
                    name: 'Side Tables',
                    href: '/side-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/side-tables.png?v=3800',
                    alt: 'Buy Side Tables Online',
                  },
                  {
                    id: 18,
                    pagetype: 'category',
                    name: 'Wall Shelves',
                    href: '/wall-shelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-shelves.png?v=3800',
                    alt: 'Buy Wall Shelves Online',
                  },
                  {
                    id: 19,
                    pagetype: 'category',
                    name: 'Shoe Racks',
                    href: '/shoe-racks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/shoe-racks.png?v=3800',
                    alt: 'Buy Shoe Racks Online',
                  },
                  {
                    id: 54,
                    pagetype: 'category',
                    name: 'Cabinets',
                    href: '/cabinet-sideboards',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cabinet-sideboards.png?v=3800',
                    alt: 'Buy Cabinets Online',
                  },
                  {
                    id: 1079,
                    pagetype: 'category',
                    name: 'Recliners',
                    href: '/recliners',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/recliners.png?v=3800',
                    alt: 'Buy Recliners Online',
                  },
                  {
                    id: 22,
                    pagetype: 'category',
                    name: 'Bookshelves',
                    href: '/bookshelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bookshelves.png?v=3800',
                    alt: 'Buy Bookshelves Online',
                  },
                  {
                    id: 1084,
                    pagetype: 'category',
                    name: 'Floor Lamps',
                    href: '/floor-lamps',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/floor-lamps.png?v=3800',
                    alt: 'Buy Floor Lamps Online',
                  },
                  {
                    id: 43,
                    pagetype: 'category',
                    name: 'Benches',
                    href: '/benches',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/benches.png?v=3800',
                    alt: 'Buy Benches Online',
                  },
                ],
              },
              {
                tabName: 'Bedroom',
                items: [
                  {
                    id: 412,
                    pagetype: 'information',
                    name: 'Beds',
                    href: '/beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/beds.png?v=3800',
                    alt: 'Buy Beds Online',
                  },
                  {
                    id: 61,
                    pagetype: 'category',
                    name: 'King Size Bed',
                    href: '/king-size-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/king-size-beds.png?v=3800',
                    alt: 'Buy King Size Bed Online',
                  },
                  {
                    id: 59,
                    pagetype: 'category',
                    name: 'Queen Size Beds',
                    href: '/queen-size-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/queen-size-beds.png?v=3800',
                    alt: 'Buy Queen Size Beds Online',
                  },
                  {
                    id: 116,
                    pagetype: 'category',
                    name: 'Diwan Beds',
                    href: '/divan-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/divan-beds.png?v=3800',
                    alt: 'Buy Diwan Beds Online',
                  },
                  {
                    id: 13,
                    pagetype: 'category',
                    name: 'Sofa Cum Bed',
                    href: '/sofa-cum-beds',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/sofa-cum-beds.png?v=3800',
                    alt: 'Buy Sofa Cum Bed Online',
                  },
                  {
                    id: 67,
                    pagetype: 'category',
                    name: 'Bedside Table',
                    href: '/bedside-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bedside-tables.png?v=3800',
                    alt: 'Buy Bedside Table Online',
                  },
                  {
                    id: 91,
                    pagetype: 'category',
                    name: 'Wardrobes',
                    href: '/wardrobes',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wardrobes.png?v=3800',
                    alt: 'Buy Wardrobes Online',
                  },
                  {
                    id: 68,
                    pagetype: 'category',
                    name: 'Dressing Table',
                    href: '/dressing-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dressing-tables.png?v=3800',
                    alt: 'Buy Dressing Table Online',
                  },
                  {
                    id: 548,
                    pagetype: 'category',
                    name: 'Mattresses',
                    href: '/mattress-online',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-online.png?v=3800',
                    alt: 'Buy Mattresses Online',
                  },
                  {
                    id: 1689,
                    pagetype: 'category',
                    name: 'Pillows',
                    href: '/pillow',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/pillow.png?v=3800',
                    alt: 'Buy Pillows Online',
                  },
                  {
                    id: 566,
                    pagetype: 'category',
                    name: 'Bed Sheets',
                    href: '/bed-sheets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bed-sheets.png?v=3800',
                    alt: 'Buy Bed Sheets Online',
                  },
                  {
                    id: 66,
                    pagetype: 'category',
                    name: 'Breakfast Tables',
                    href: '/breakfast-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/breakfast-tables.png?v=3800',
                    alt: 'Buy Breakfast Tables Online',
                  },
                ],
              },
              {
                tabName: 'Dining',
                items: [
                  {
                    id: 47,
                    pagetype: 'category',
                    name: '6 Seater Dining',
                    href: '/6-seater-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/6-seater-dining-table-sets.png?v=3800',
                    alt: 'Buy 6 Seater Dining Online',
                  },
                  {
                    id: 46,
                    pagetype: 'category',
                    name: '4 Seater Dining',
                    href: '/4-seater-dining-table-sets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/4-seater-dining-table-sets.png?v=3800',
                    alt: 'Buy 4 Seater Dining Online',
                  },
                  {
                    id: 48,
                    pagetype: 'category',
                    name: 'Dining Tables',
                    href: '/dining-tables',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dining-tables.png?v=3800',
                    alt: 'Buy Dining Tables Online',
                  },
                  {
                    id: 43,
                    pagetype: 'category',
                    name: 'Benches',
                    href: '/benches',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/benches.png?v=3800',
                    alt: 'Buy Benches Online',
                  },
                  {
                    id: 383,
                    pagetype: 'category',
                    name: 'Dining Chairs',
                    href: '/dining-chairs',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/dining-chairs.png?v=3800',
                    alt: 'Buy Dining Chairs Online',
                  },
                  {
                    id: 712,
                    pagetype: 'category',
                    name: 'Kitchen Racks',
                    href: '/kitchen-racks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/kitchen-racks.png?v=3800',
                    alt: 'Buy Kitchen Racks Online',
                  },
                  {
                    id: 54,
                    pagetype: 'category',
                    name: 'Cabinets',
                    href: '/cabinet-sideboards',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cabinet-sideboards.png?v=3800',
                    alt: 'Buy Cabinets Online',
                  },
                  {
                    id: 177,
                    pagetype: 'category',
                    name: 'Kitchen Cabinets',
                    href: '/kitchen-cabinets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/kitchen-cabinets.png?v=3800',
                    alt: 'Buy Kitchen Cabinets Online',
                  },
                  {
                    id: 540,
                    pagetype: 'category',
                    name: 'Crockery Units',
                    href: '/crockery-units',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/crockery-units.png?v=3800',
                    alt: 'Buy Crockery Units Online',
                  },
                  {
                    id: 53,
                    pagetype: 'category',
                    name: 'Bar Cabinets',
                    href: '/bar-cabinets',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/bar-cabinets.png?v=3800',
                    alt: 'Buy Bar Cabinets Online',
                  },
                  {
                    id: 1113,
                    pagetype: 'category',
                    name: 'Serving Trays',
                    href: '/serving-trays',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/serving-trays.png?v=3800',
                    alt: 'Buy Serving Trays Online',
                  },
                  {
                    id: 1159,
                    pagetype: 'category',
                    name: 'Table Runners',
                    href: '/table-runner',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/table-runner.png?v=3800',
                    alt: 'Buy Table Runners Online',
                  },
                ],
              },
              {
                tabName: 'Mattress',
                items: [
                  {
                    id: 550,
                    pagetype: 'category',
                    name: 'King Size Mattress',
                    href: '/king-size-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/king-size-mattress.png?v=3800',
                    alt: 'Buy King Size Mattress Online',
                  },
                  {
                    id: 551,
                    pagetype: 'category',
                    name: 'Queen Size Mattress',
                    href: '/queen-size-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/queen-size-mattress.png?v=3800',
                    alt: 'Buy Queen Size Mattress Online',
                  },
                  {
                    id: 1841,
                    pagetype: 'category',
                    name: 'Memory Foam Mattress',
                    href: '/memory-foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/memory-foam-mattress.png?v=3800',
                    alt: 'Buy Memory Foam Mattress Online',
                  },
                  {
                    id: 1857,
                    pagetype: 'category',
                    name: 'Foam Mattress',
                    href: '/foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/foam-mattress.png?v=3800',
                    alt: 'Buy Foam Mattress Online',
                  },
                  {
                    id: 1807,
                    pagetype: 'category',
                    name: 'Orthopedic Mattress',
                    href: '/orthopedic-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/orthopedic-mattress.png?v=3800',
                    alt: 'Buy Orthopedic Mattress Online',
                  },
                  {
                    id: 700,
                    pagetype: 'category',
                    name: 'Cool Gel Mattress',
                    href: '/cool-gel-memory-foam-mattress',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cool-gel-memory-foam-mattress.png?v=3800',
                    alt: 'Buy Cool Gel Mattress Online',
                  },
                  {
                    id: 1219,
                    pagetype: 'category',
                    name: 'Mattress Protectors',
                    href: '/mattress-protectors',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-protectors.png?v=3800',
                    alt: 'Buy Mattress Protectors Online',
                  },
                  {
                    id: 1765,
                    pagetype: 'category',
                    name: 'Mattress Toppers',
                    href: '/mattress-toppers',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mattress-toppers.png?v=3800',
                    alt: 'Buy Mattress Toppers Online',
                  },
                  {
                    id: 1689,
                    pagetype: 'category',
                    name: 'Pillows',
                    href: '/pillow',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/pillow.png?v=3800',
                    alt: 'Buy Pillows Online',
                  },
                  {
                    id: 2133,
                    pagetype: 'category',
                    name: 'Cervical Pillows',
                    href: '/cervical-pillows',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cervical-pillows.png?v=3800',
                    alt: 'Buy Cervical Pillows Online',
                  },
                  {
                    id: 3847,
                    pagetype: 'category',
                    name: 'Cuddle Pillow',
                    href: '/cuddle-pillow',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/cuddle-pillow.png?v=3800',
                    alt: 'Buy Cuddle Pillow Online',
                  },
                  {
                    id: 1898,
                    pagetype: 'category',
                    name: 'Travel Pillows',
                    href: '/travel-pillows',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/travel-pillows.png?v=3800',
                    alt: 'Buy Travel Pillows Online',
                  },
                ],
              },
              {
                tabName: 'Decor',
                items: [
                  {
                    id: 70,
                    pagetype: 'category',
                    name: 'Candle Stands',
                    href: '/candle-stands',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/candle-stands.png?v=3800',
                    alt: 'Buy Candle Stands Online',
                  },
                  {
                    id: 1357,
                    pagetype: 'category',
                    name: 'Religious Idols',
                    href: '/religious-idol',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/religious-idol.png?v=3800',
                    alt: 'Buy Religious Idols Online',
                  },
                  {
                    id: 21,
                    pagetype: 'category',
                    name: 'Home Temple',
                    href: '/home-temple',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/home-temple.png?v=3800',
                    alt: 'Buy Home Temple Online',
                  },
                  {
                    id: 72,
                    pagetype: 'category',
                    name: 'Wall Decor',
                    href: '/wall-decor',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-decor.png?v=3800',
                    alt: 'Buy Wall Decor Online',
                  },
                  {
                    id: 1861,
                    pagetype: 'category',
                    name: 'Vases',
                    href: '/vases',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/vases.png?v=3800',
                    alt: 'Buy Vases Online',
                  },
                  {
                    id: 1170,
                    pagetype: 'category',
                    name: 'Table Decor',
                    href: '/table-decor',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/table-decor.png?v=3800',
                    alt: 'Buy Table Decor Online',
                  },
                  {
                    id: 1092,
                    pagetype: 'category',
                    name: 'Wall Clocks',
                    href: '/wall-clocks',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-clocks.png?v=3800',
                    alt: 'Buy Wall Clocks Online',
                  },
                  {
                    id: 18,
                    pagetype: 'category',
                    name: 'Wall Shelves',
                    href: '/wall-shelves',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/wall-shelves.png?v=3800',
                    alt: 'Buy Wall Shelves Online',
                  },
                  {
                    id: 1707,
                    pagetype: 'category',
                    name: 'Mirrors',
                    href: '/mirrors',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/mirrors.png?v=3800',
                    alt: 'Buy Mirrors Online',
                  },
                  {
                    id: 1100,
                    pagetype: 'category',
                    name: 'Artificial Plants',
                    href: '/artificial-plants',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/artificial-plants.png?v=3800',
                    alt: 'Buy Artificial Plants Online',
                  },
                  {
                    id: 1197,
                    pagetype: 'category',
                    name: 'Key Holders',
                    href: '/key-holders',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/key-holders.png?v=3800',
                    alt: 'Buy Key Holders Online',
                  },
                  {
                    id: 1113,
                    pagetype: 'category',
                    name: 'Serving Trays',
                    href: '/serving-trays',
                    image:
                      'data/ws-nextjs/homenew-production/shop-by-categories/serving-trays.png?v=3800',
                    alt: 'Buy Serving Trays Online',
                  },
                ],
              },
            ],
          },
        },
        {
          component: 'product-carousel-client',
          section: {
            title: 'Still Looking For This',
            subtitle: 'A Choice You Can Rely On for Indian Homes',
            bgColor: '#FAEFE6',
            products: [],
          },
        },
        {
          component: 'experience-stores',
          section: {
            title:
              '<p class="flex justify-center items-center gap-2 text-sm md:text-2xl leading-6 font-redhatMedium text-secondarytext text-center">\n          <strong class="text-4xl md:text-2xl leading-6">94+ </strong>\n          <span class="text-left leading-4 tracking-wide">\n            Experience Stores <br class="md:hidden" /> Across India\n          </span>\n        </p>',
            bgcolor: null,
            viewAll: {
              label: 'View All Stores',
              href: '/offline-furniture-store',
            },
            cta: [
              {
                label: 'Visit Nearest Store',
                href: '/offline-furniture-store',
              },
              {
                label: 'Book an Appointment',
                href: '#modal',
              },
            ],
            media: {
              type: 'video',
              url: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/experience-stores/store.mp4',
              thumbnail:
                'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/experience-stores/store-thumb.png',
            },
            items: [
              {
                name: 'Bangalore',
                count: '15 Stores',
                href: '/furniture-store-bangalore',
                image: 'data/store page/Bangalore .png',
                alt: 'Furniture Store in Bangalore',
              },
              {
                name: 'Hyderabad',
                count: '10 Stores',
                href: '/furniture-store-hyderabad',
                image: 'data/store page/Hyderabad.png',
                alt: 'Furniture Store in Hyderabad',
              },
              {
                name: 'Mumbai',
                count: '9 Stores',
                href: '/furniture-store-mumbai',
                image: 'data/store page/Mumbai.png',
                alt: 'Furniture Store in Mumbai',
              },
              {
                name: 'Pune',
                count: '9 Stores',
                href: '/furniture-store-pune',
                image: 'data/store page/Pune.png',
                alt: 'Furniture Store in Pune',
              },
              {
                name: 'Chennai',
                count: '7 Stores',
                href: '/furniture-store-chennai',
                image: 'data/store page/Chennai.png',
                alt: 'Furniture Store in Chennai',
              },
              {
                name: 'Delhi',
                count: '4 Stores',
                href: '/furniture-store-delhi',
                image: 'data/store page/Delhi.png',
                alt: 'Furniture Store in Delhi',
              },
              {
                name: 'Noida',
                count: '4 Stores',
                href: '/furniture-store-noida',
                image: 'data/store page/Noida .png',
                alt: 'Furniture Store in Noida',
              },
              {
                name: 'Kolkata',
                count: '3 Stores',
                href: '/furniture-store-kolkata',
                image: 'data/store page/Kolkata..png',
                alt: 'Furniture Store in Kolkata',
              },
              {
                name: 'Gurgaon',
                count: '3 Stores',
                href: '/furniture-store-gurgaon',
                image: 'data/store page/Gurugram.png',
                alt: 'Furniture Store in Gurgaon',
              },
              {
                name: 'Jaipur',
                count: '2 Stores',
                href: '/furniture-store-jaipur',
                image: 'data/store page/jaipur.png',
                alt: 'Furniture Store in Jaipur',
              },
              {
                name: 'Udaipur',
                count: '2 Stores',
                href: '/furniture-store-udaipur',
                image: 'data/store page/udaipur.png',
                alt: 'Furniture Store in Udaipur',
              },
              {
                name: 'View More',
                count: '23+ Cities',
                href: '/offline-furniture-store',
                image: null,
                alt: 'WoodenStreet offline furniture store',
              },
            ],
          },
        },
        {
          component: 'category-showcase',
          section: {
            title:
              "India's Finest <h1 class='inline-block'>Online Furniture</h1> Brand",
            subtitle:
              "Buy <a class='text-primaryBg' href='/furniture'>Furniture</a> Online from our extensive collection of wooden furniture units to give your home an elegant touch at affordable prices. We offer a wide range of wooden furniture online to suit your home interiors. You can either buy furniture carved out of solid wood material from our offerings or get it customized to match your requirements. Buy furniture online and find the features, functionality, dimensions of the products, all with great ease. You can also avail the exciting deals and discount offers on our online furniture store.",
            categories: [
              {
                id: 17,
                pagetype: 'information',
                name: 'Living Room',
                href: '/living-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/living-room-furniture.png?v=3800',
                alt: 'Living Room Furniture',
              },
              {
                id: 19,
                pagetype: 'information',
                name: 'Bedroom',
                href: '/bedroom-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/bedroom-furniture.png?v=3800',
                alt: 'Bedroom Furniture',
              },
              {
                id: 18,
                pagetype: 'information',
                name: 'Dining Room',
                href: '/dining-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/dining-room-furniture.png?v=3800',
                alt: 'Dining Room Furniture',
              },
              {
                id: 28,
                pagetype: 'information',
                name: 'Study',
                href: '/study-room-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/study-room-furniture.png?v=3800',
                alt: 'Study Furniture',
              },
              {
                id: 21,
                pagetype: 'information',
                name: 'Outdoor',
                href: '/outdoor-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/outdoor-furniture.png?v=3800',
                alt: 'Outdoor Furniture',
              },
              {
                id: 400,
                pagetype: 'information',
                name: 'Kitchen',
                href: '/kitchen-furniture',
                image:
                  'data/ws-nextjs/homenew-production/category-showcase/kitchen-furniture.png?v=3800',
                alt: 'Kitchen Furniture',
              },
            ],
          },
        },
        {
          component: 'product-carousel',
          section: {
            title: 'Discover what’s new',
            subtitle: 'Designed to refresh your everyday life',
            cta: {
              id: 1976,
              pagetype: 'category',
              label: 'View All',
              href: '/new-arrivals',
            },
            bgColor: '#F5F5F5',
            products: [
              {
                product_id: 92622,
                name: 'Samvaad 3 Seater Sofa with Cane Accents (Cotton, Jade Ivory)',
                url: 'product/samvaad-3-seater-sofa-with-cane-accents-cotton-jade-ivory',
                image:
                  'cache/data/Chesterbury-sofa/Jade-Ivory/78956-750x650.jpg',
                alt: 'Samvaad 3 Seater Sofa with Cane Accents (Cotton, Jade Ivory)',
                quantity: 5,
                price: '79999.0000',
                special_price: 49989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92622.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92622.png',
              },
              {
                product_id: 88672,
                name: 'Ayaana Sheesham Wood 3 Seater Sofa Cum Bed with Cane Weaving & Premium Upholstery (Teak Finish)',
                url: 'product/ayaana-sheesham-wood-3-seater-sofa-cum-bed-with-cane-weaving-premium-upholstry-teak-finish',
                image:
                  'cache/data/sofa-beds/ayaana-sheesham-wood-3-seater-sofa-cum-bed-with-cane-weaving-teak-finish/1-750x650.jpg',
                alt: 'Ayaana Wooden 3 Seater Sofa Cum Bed | Pull Out Sofa Bed with Cane Weaving | 36 month Warranty and Free Delivery in India',
                quantity: 5,
                price: '90435.0000',
                special_price: 63989,
                flat_off: 3000,
                star: 4.5,
                rating: 36,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88672.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88672.png',
              },
              {
                product_id: 92611,
                name: 'Tarashi Ash Wood Coffee Tables, Set of 2 (Teak Finish)',
                url: 'product/tarashi-ash-wood-coffee-tables-set-of-2-teak-finish',
                image: 'cache/data/Tarashi-coffee table/6-750x650.jpg',
                alt: 'Tarashi Ash Wood Coffee Tables, Set of 2 (Teak Finish)',
                quantity: 5,
                price: '39185.0000',
                special_price: 24989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92611.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92611.png',
              },
              {
                product_id: 92726,
                name: 'Estelle Mango Wood and Cane TV Unit (Teak Finish)',
                url: 'product/estelle-mango-wood-and-cane-tv-unit-teak-finish',
                image:
                  'cache/data/tv-units-mdf/Estelle Mango Wood /NEW 3D IMG/203-750x650.jpg',
                alt: 'Estelle Mango Wood and Cane TV Unit (Teak Finish)',
                quantity: 5,
                price: '45782.0000',
                special_price: 29989,
                flat_off: 0,
                star: 4.3,
                rating: 13,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92726.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92726.png',
              },
              {
                product_id: 92709,
                name: 'Balikos Ash Wood Bed with 4 Drawer Storage and Cane Detailing (King Size, Teak Finish)',
                url: 'product/balikos-ash-wood-bed-with-4-drawer-storage-and-cane-detailing-king-size-teak-finish',
                image: 'cache/data/BALIKOS-BED/Teak Finish/106-750x650.jpg',
                alt: 'Balikos Ash Wood Bed with 4 Drawer Storage and Cane Detailing (King Size, Teak Finish)',
                quantity: 5,
                price: '109989.0000',
                special_price: 68989,
                flat_off: 3000,
                star: 4.7,
                rating: 28,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92709.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92709.png',
              },
              {
                product_id: 92659,
                name: 'Shrutika Premium Mango Wood Bookshelf with Cane Doors (Teak Finish)',
                url: 'product/shrutika-mango-wood-bookshelf-with-cane-accented-closed-doors-teak-finish',
                image:
                  'cache/data/Shrutika Wood Bookshelf/Teak Finish/15-750x650.jpg',
                alt: 'Shrutika Premium Mango Wood Bookshelf with Cane Doors (Teak Finish)',
                quantity: 5,
                price: '64722.0000',
                special_price: 47989,
                flat_off: 0,
                star: 4.8,
                rating: 29,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92659.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92659.png',
              },
              {
                product_id: 92424,
                name: 'Calmora Engineered Wood Bed with Upholstered Headboard and Spacious Box Storage (King Size, Columbian Walnut Finish)',
                url: 'product/calmora-engineered-wood-bed-with-upholstered-headboard-and-spacious-box-storage-king-size-columbian-walnut-finish',
                image:
                  'cache/data/Calmora-Bed/Columbian-Walnut/King-Size/1101-750x650.jpg',
                alt: 'Calmora Engineered Wood Bed with Upholstered Headboard and Spacious Box Storage (King Size, Columbian Walnut Finish)',
                quantity: 5,
                price: '38989.0000',
                special_price: 21989,
                flat_off: 2000,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92424.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92424.png',
              },
              {
                product_id: 92663,
                name: 'Riwaaz Sheesham Wood Wardrobe With Cane Accent (Teak Finish)',
                url: 'product/riwaaz-sheesham-wood-wardrobe-with-cane-accent-teak-finish',
                image:
                  'cache/data/Riwaaz solid wood wardrobe/Teak Finish/69-750x650.jpg',
                alt: 'Riwaaz Sheesham Wood Wardrobe With Cane Accent (Teak Finish)',
                quantity: 5,
                price: '59999.0000',
                special_price: 49989,
                flat_off: 0,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92663.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92663.png',
              },
              {
                product_id: 92682,
                name: 'Udaya Sheesham Wood Arm Chair (Green Stripe, Teak finish)',
                url: 'product/udaya-sheesham-wood-arm-chair-green-stripe-teak-finish',
                image: 'cache/data/Udaya Lounge Chair/101-750x650.jpg',
                alt: 'Udaya Sheesham Wood Lounge Chair (Green Stripe, Teak finish)',
                quantity: 5,
                price: '39822.0000',
                special_price: 17989,
                flat_off: 1000,
                star: 4.7,
                rating: 14,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92682.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92682.png',
              },
            ],
          },
        },
        {
          component: 'product-carousel',
          section: {
            title: 'Top-Rated by Indian Homes',
            subtitle: 'Crafted to complement Indian lifestyles',
            cta: {
              id: 13,
              pagetype: 'category',
              label: 'View All',
              href: '/sofa-cum-beds',
            },
            bgColor: null,
            products: [
              {
                product_id: 88282,
                name: 'Lotus Premium Sheesham Wood King Size Bed with Drawer Storage (Honey Finish)',
                url: 'product/lotus-premium-sheesham-wood-bed-with-drawer-storage-king-size-honey-finish',
                image:
                  'cache/data/bed-without-storage/lotus/drawer-storage/honey/new-logo/5-750x650.jpg',
                alt: 'Lotus Premium Sheesham Wood King Size Bed with Drawer Storage (Honey Finish)',
                quantity: 9,
                price: '80788.0000',
                special_price: 55989,
                flat_off: 1000,
                star: 4.5,
                rating: 72,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88282.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/88282.png',
              },
              {
                product_id: 89113,
                name: 'Valence 6 Seater Sheesham Wood Quartz Top Dining Table Set (Teak Finish)',
                url: 'product/valence-6-seater-sheesham-wood-quartz-top-dining-table-set-teak-finish',
                image: 'cache/data/dining-set/6-seater/valence/16-750x650.jpg',
                alt: '6 seater dining table online india, dining table designs 6 seater',
                quantity: 5,
                price: '142742.0000',
                special_price: 85989,
                flat_off: 0,
                star: 4.7,
                rating: 47,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/89113.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/89113.png',
              },
              {
                product_id: 61611,
                name: 'Lorenz 3 Seater Sofa (Cotton, Jade Ivory)',
                url: 'product/lorenz-3-seater-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/adrick-3-seater-sofa/product/jade-ivory/103-750x650.jpg',
                alt: 'buy 3 Seater Velvet Fabric Sofa Set online price',
                quantity: 14,
                price: '76342.0000',
                special_price: 45989,
                flat_off: 3000,
                star: 4.8,
                rating: 187,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/61611.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/61611.png',
              },
              {
                product_id: 6149,
                name: 'Feltro Sheesham Wood Sofa Bed With Storage (King Size, Honey Irish Cream)',
                url: 'product/feltro-sofa-cum-bed-honey-finish',
                image:
                  'cache/data/sofa-beds/feltro-sofa-cum-bed/updated/honey/new -IMG /13-750x650.jpg',
                alt: 'Feltro Solid Wood Sofa Bed With Storage | 3 Seater King Size Sofa Cum Bed | Best Sofa Cum Bed Price in India with side pocket storage & 36 Month Warranty',
                quantity: 29,
                price: '60599.0000',
                special_price: 38989,
                flat_off: 6000,
                star: 4.8,
                rating: 1577,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/6149.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/6149.png',
              },
              {
                product_id: 91528,
                name: 'Glide Premium Solid Wood TV Unit with Cane Panel Cabinet (Mango Wood, Teak Finish)',
                url: 'product/glide-premium-mango-wood-tv-unit-with-cane-and-brass-accents-2-drawers-open-shelves-and-cabinet-storage-fits-up-to-75-tv-mid-century-rattan-door-entertainment-cabinet-mango-wood-teak-finish',
                image:
                  'cache/data/Halen-TVunit/Honey-Finish/teak -finish 4legs/5-750x650.jpg',
                alt: 'Glide Mango Wood TV Unit Design with Cane & Brass Accents',
                quantity: 5,
                price: '59999.0000',
                special_price: 29989,
                flat_off: 3000,
                star: 4.5,
                rating: 18,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/91528.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/91528.png',
              },
              {
                product_id: 78051,
                name: 'Oasis L-Shape Left Aligned Sectional Sofa (Cotton, Jade Ivory)',
                url: 'product/oasis-l-shape-left-aligned-sectional-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/oasis-l-shape-sectional-fabric-sofa-cotton-jade-ivory/new-logo/NEW 3D IMG/New Looks /1-750x650.jpg',
                alt: 'Buy L Shaped Sofa Bed with Storage | fabric sofa cum bed | sofa bed | latest sofa design',
                quantity: 19,
                price: '130199.0000',
                special_price: 78989,
                flat_off: 5000,
                star: 4.8,
                rating: 167,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/78051.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/78051.png',
              },
              {
                product_id: 56652,
                name: 'Carolina Lounge Chair (Ginger Bread)',
                url: 'product/carolina-lounge-chair-ginger-bread',
                image:
                  'cache/data/china-furniture/carolina-lounge-chair-brown/brown/Cream/set images/new-logo/1-750x650.jpg',
                alt: 'Wing Chairs For Living Room - Carolina Lounge Chair for Bedroom',
                quantity: 26,
                price: '38162.0000',
                special_price: 21489,
                flat_off: 2500,
                star: 4.9,
                rating: 399,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56652.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56652.png',
              },
              {
                product_id: 45702,
                name: 'Amitava Home Temple (Walnut Finish)',
                url: 'product/amitava-home-temple-walnut-finish',
                image:
                  'cache/data/home-temple/emeric-home-temple/walnut-finish/new-logo/1-750x650.jpg',
                alt: 'mandir for home online, wooden mandir online | wood temple for home | mandir design in home | wooden temple design | puja mandir for home',
                quantity: 5,
                price: '54999.0000',
                special_price: 34989,
                flat_off: 0,
                star: 5,
                rating: 427,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/45702.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/45702.png',
              },
              {
                product_id: 56656,
                name: 'Osbert 3 Seater Curved Sofa (Cotton, Jade Ivory)',
                url: 'product/osbert-3-seater-curved-sofa-cotton-jade-ivory',
                image:
                  'cache/data/fabric-sofa/osbert-3-seater-curved-sofa/jade-ivory/new /Osbert-3-Seater-750x650.jpg',
                alt: 'buy Velvet Fabric Sofa Set online price | 3 Seater Sofa Design For Living Room',
                quantity: 23,
                price: '69798.0000',
                special_price: 47989,
                flat_off: 0,
                star: 4.7,
                rating: 365,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56656.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/56656.png',
              },
            ],
          },
        },
        {
          component: 'festive-collection',
          section: {
            title: 'Beautify Every Corner with Elegance',
            subtitle: 'Explore timeless pieces for every nook and space',
            tagline: 'UPTO 60% OFF',
            bgColor: '#FFF2F2',
            cta: {
              id: 25,
              pagetype: 'information',
              label: 'View All',
              href: '/home-decors',
            },
            categories: [
              {
                id: 1084,
                pagetype: 'category',
                name: 'Floor Lamps',
                href: '/floor-lamps',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/floor-lamps.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 71,
                pagetype: 'category',
                name: 'Hanging Lights',
                href: '/hanging-lights',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/hanging-lights.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 21,
                pagetype: 'category',
                name: 'Home Temple',
                href: '/home-temple',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/home-temple.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1113,
                pagetype: 'category',
                name: 'Serving Trays',
                href: '/serving-trays',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/serving-trays.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 72,
                pagetype: 'category',
                name: 'Wall Decor',
                href: '/wall-decor',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/wall-decor.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 712,
                pagetype: 'category',
                name: 'Kitchen Racks',
                href: '/kitchen-racks',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/kitchen-racks.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1157,
                pagetype: 'category',
                name: 'Chopping Board',
                href: '/chopping-board',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/chopping-board.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 1100,
                pagetype: 'category',
                name: 'Artificial Plants',
                href: '/artificial-plants',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/artificial-plants.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
              {
                id: 30,
                pagetype: 'category',
                name: 'Laptop Tables',
                href: '/laptop-tables',
                image:
                  'data/ws-nextjs/homenew-production/festive-collection/laptop-tables.png?v=3800',
                alt: 'Furniture Website | Online Furniture Shopping',
              },
            ],
          },
        },
        {
          component: 'mid-banners',
          section: [
            {
              id: 17,
              pagetype: 'category',
              name: 'TV Units',
              href: '/tv-units',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/tv-units.png?v=3800',
              alt: 'woodenstreet - TV Units',
            },
            {
              id: 674,
              pagetype: 'category',
              name: 'Office Chairs',
              href: '/office-chairs',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/office-chairs.png?v=3800',
              alt: 'woodenstreet - Office Chairs',
            },
            {
              id: 21,
              pagetype: 'category',
              name: 'Home Temple',
              href: '/home-temple',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/home-temple.png?v=3800',
              alt: 'woodenstreet - Home Temple',
            },
            {
              id: 29,
              pagetype: 'category',
              name: 'All Study Tables',
              href: '/all-study-tables',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/all-study-tables.png?v=3800',
              alt: 'woodenstreet - All Study Tables',
            },
            {
              id: 1689,
              pagetype: 'category',
              name: 'Pillows',
              href: '/pillow',
              image:
                'data/ws-nextjs/homenew-production/mid-banners/pillow.png?v=3800',
              alt: 'woodenstreet - Pillows',
            },
          ],
        },
        {
          component: 'product-video-carousel',
          section: {
            title: 'Stories Behind the Style',
            subtitle: '',
            cta: {
              id: 1976,
              pagetype: 'category',
              label: 'View All',
              href: '/new-arrivals',
            },
            products: [
              {
                product_id: 59451,
                name: 'Danon Lounge Chair (Blue Stripe)',
                url: 'product/danon-lounge-chair-blue-stripe',
                image:
                  'cache/data/wing-chairs/danon-wingback-chair/updated/blue-strip/product/new-logo/1-750x650.jpg',
                alt: 'Accent Chairs For Living Room - Danon Lounge Chair for Bedroom',
                quantity: 5,
                price: '40800.0000',
                special_price: 23989,
                flat_off: 0,
                star: 4.9,
                rating: 277,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/59451.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/59451.png',
              },
              {
                product_id: 92375,
                name: 'Avelis Premium Outdoor Chair with Rattan-Style Weave & PP Durability (Grey)',
                url: 'product/avelis-premium-outdoor-chair-with-rattan-style-weave-pp-durability-grey',
                image: 'cache/data/Avelis Chair/Grey/30-750x650.jpg',
                alt: 'Avelis Premium Outdoor Chair with Rattan-Style Weave & PP Durability (Grey)',
                quantity: 40,
                price: '7800.0000',
                special_price: 4589,
                flat_off: 0,
                star: 5,
                rating: 50,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92375.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92375.png',
              },
              {
                product_id: 57194,
                name: 'Lorenz 3 Seater Sofa (Velvet, Dark Olive Green)',
                url: 'product/lorenz-3-seater-sofa-velvet-dark-olive-green',
                image:
                  'cache/data/fabric-sofa/adrick-3-seater-sofa/product/Dark-olive-green/new-logo/103-750x650.jpg',
                alt: 'buy 3 Seater Sofa Set online price | Fabric sofa design for hall',
                quantity: 5,
                price: '76500.0000',
                special_price: 44989,
                flat_off: 0,
                star: 4.9,
                rating: 162,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/57194.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/57194.png',
              },
              {
                product_id: 92384,
                name: 'Clouda Modern Upholstered Chair in Boucle Fabric (White)',
                url: 'product/clouda-modern-upholstered-chair-in-bookley-fabric-white',
                image: 'cache/data/Clouda Chair/White/9-750x650.jpg',
                alt: 'Clouda Premium Upholstered Chair in Boucle Fabric (White)',
                quantity: 12,
                price: '11400.0000',
                special_price: 5499,
                flat_off: 1190,
                star: 5,
                rating: 50,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92384.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92384.png',
              },
              {
                product_id: 92985,
                name: 'Aranyam European Ash Wood 3 Seater Sofa with Cane Detailing (Fern Petal)',
                url: 'product/aranyam-european-ash-wood-3-seater-sofa-with-cane-detailing-green-upholstery',
                image: 'cache/data/Aranyam Sofa/1-750x650.jpg',
                alt: 'Aranyam European Ash Wood 3 Seater Sofa with Cane Detailing (Fern Petal)',
                quantity: 5,
                price: '124100.0000',
                special_price: 72989,
                flat_off: 0,
                star: 3,
                rating: 145,
                video:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92985.mp4',
                thumbnail:
                  'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/product-carousel/92985.png',
              },
            ],
          },
        },
        {
          component: 'category-grid',
          section: {
            title: 'Home Decor',
            subtitle: 'Because every detail matters',
            bgColor: '#FFF0F0',
            cta: {
              id: 25,
              pagetype: 'information',
              label: 'View All',
              href: '/home-decors',
            },
            categories: [
              {
                id: 1707,
                pagetype: 'category',
                name: 'Mirrors',
                href: '/mirrors',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/mirrors.png?v=3800',
                alt: 'Home Decor Online Mirrors',
                price: 'From ₹989',
              },
              {
                id: 1168,
                pagetype: 'category',
                name: 'Wall Paintings',
                href: '/wall-paintings',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/wall-paintings.png?v=3800',
                alt: 'Home Decor Online Wall Paintings',
                price: 'From ₹299',
              },
              {
                id: 1113,
                pagetype: 'category',
                name: 'Serving Trays',
                href: '/serving-trays',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/serving-trays.png?v=3800',
                alt: 'Home Decor Online Serving Trays',
                price: 'From ₹323',
              },
              {
                id: 1861,
                pagetype: 'category',
                name: 'Vases',
                href: '/vases',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/vases.png?v=3800',
                alt: 'Home Decor Online Vases',
                price: 'From ₹299',
              },
              {
                id: 80,
                pagetype: 'category',
                name: 'Figurines',
                href: '/figurines',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/figurines.png?v=3800',
                alt: 'Home Decor Online Figurines',
                price: 'From ₹375',
              },
              {
                id: 579,
                pagetype: 'category',
                name: 'Artificial Flowers',
                href: '/artificial-flowers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/artificial-flowers.png?v=3800',
                alt: 'Home Decor Online Artificial Flowers',
                price: 'From ₹119',
              },
              {
                id: 572,
                pagetype: 'category',
                name: 'Clocks',
                href: '/clocks',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/clocks.png?v=3800',
                alt: 'Home Decor Online Clocks',
                price: 'From ₹699',
              },
              {
                id: 1125,
                pagetype: 'category',
                name: 'Dinner Sets',
                href: '/dinner-sets',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/dinner-sets.png?v=3800',
                alt: 'Home Decor Online Dinner Sets',
                price: 'From ₹795',
              },
            ],
          },
        },
        {
          component: 'furniture-proposal',
          section: [
            {
              id: 'home-interiors',
              title: 'Home Interiors',
              subtitle: 'Where Moodboards Come Alive',
              startingPrice: {
                label: 'Starting From',
                amount: '₹2.5 Lakh',
              },
              services: ['Kitchen', 'Wardrobe', 'TV Units', 'and more..'],
              modal: {
                title: 'Book a FREE Consultation',
                subtitle:
                  'Schedule a free design consultation with our experts',
                cta: 'Book Now',
              },
              cta: [
                {
                  label: 'Book a FREE Consultation',
                  href: 'consultation-booking',
                },
                {
                  label: 'Know More',
                  href: '/modular-kitchen-designs',
                },
              ],
              hero: {
                image: [
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-interior.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-business.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                ],
              },
              gallery: [
                {
                  name: 'Modular Kitchen',
                  href: '/modular-kitchen-designs',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-kitchen-designs.png',
                  alt: 'Modern modular kitchen design',
                },
                {
                  name: 'Modular Wardrobe',
                  href: '/modular-wardrobe-designs',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-wardrobe-designs.png',
                  alt: 'Organized wardrobe interior',
                },
                {
                  name: 'TV Units Design',
                  href: '/modular-tv-units',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/modular-tv-units.png',
                  alt: 'Contemporary TV unit design',
                },
              ],
            },
            {
              id: 'home-interiors',
              title: 'Business Furniture',
              subtitle: 'Solutions for Hotels, Offices & More',
              category: [
                'Hotels Furniture',
                'Restaurant Furniture',
                'Office Furniture',
              ],
              modal: {
                title: 'Book a FREE Consultation',
                subtitle:
                  'Schedule a free design consultation with our experts',
                cta: 'Book Now',
              },
              cta: [
                {
                  label: 'Book a FREE Consultation',
                  href: 'consultation-booking',
                },
                {
                  label: 'Know More',
                  href: '/hotel-furniture',
                },
              ],
              hero: {
                image: [
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-business.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                  {
                    src: 'https://images.woodenstreet.de/image/data/ws-nextjs/homenew-production/furniture-proposal/home-interior.jpg',
                    alt: 'Modern wardrobe interior design with organized clothing',
                  },
                ],
              },
              gallery: [
                {
                  name: 'Hotel Furniture',
                  href: '/hotel-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/hotel-furniture.png',
                  alt: 'Luxury hotel room furniture',
                },
                {
                  name: 'Restaurant Furniture',
                  href: '/restaurant-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/restaurant-furniture.png',
                  alt: 'Modern restaurant dining furniture',
                },
                {
                  name: 'Office Furniture',
                  href: '/office-furniture',
                  image:
                    'data/ws-nextjs/homenew-production/furniture-proposal/office-furniture.png',
                  alt: 'Contemporary office workspace furniture',
                },
              ],
            },
          ],
        },
        {
          component: 'category-grid',
          section: {
            title: 'Home Furnishing',
            subtitle: 'Looks Luxe, Feels Cozy',
            bgColor: '#F0F3FF',
            cta: {
              id: 147,
              pagetype: 'information',
              label: 'View All',
              href: '/home-furnishing',
            },
            categories: [
              {
                id: 1151,
                pagetype: 'category',
                name: 'Sofa Covers',
                href: '/sofa-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/sofa-covers.png?v=3800',
                alt: 'Home Furnishings Online Sofa Covers',
                price: 'From ₹749',
              },
              {
                id: 547,
                pagetype: 'category',
                name: 'Cushion Covers',
                href: '/cushion-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/cushion-covers.png?v=3800',
                alt: 'Home Furnishings Online Cushion Covers',
                price: 'From ₹279',
              },
              {
                id: 1543,
                pagetype: 'category',
                name: 'Chair Covers',
                href: '/chair-covers',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/chair-covers.png?v=3800',
                alt: 'Home Furnishings Online Chair Covers',
                price: 'From ₹249',
              },
              {
                id: 1219,
                pagetype: 'category',
                name: 'Mattress Protectors',
                href: '/mattress-protectors',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/mattress-protectors.png?v=3800',
                alt: 'Home Furnishings Online Mattress Protectors',
                price: 'From ₹699',
              },
              {
                id: 566,
                pagetype: 'category',
                name: 'Bed Sheets',
                href: '/bed-sheets',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/bed-sheets.png?v=3800',
                alt: 'Home Furnishings Online Bed Sheets',
                price: 'From ₹399',
              },
              {
                id: 176,
                pagetype: 'category',
                name: 'Carpets & Rugs',
                href: '/rugs-and-carpets',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/rugs-and-carpets.png?v=3800',
                alt: 'Home Furnishings Online Carpets & Rugs',
                price: 'From ₹558',
              },
              {
                id: 1176,
                pagetype: 'category',
                name: 'Table Linen',
                href: '/table-linen',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/table-linen.png?v=3800',
                alt: 'Home Furnishings Online Table Linen',
                price: 'From ₹399',
              },
              {
                id: 1439,
                pagetype: 'category',
                name: 'Sofa Throws',
                href: '/sofa-throws',
                image:
                  'data/ws-nextjs/homenew-production/category-grid/sofa-throws.png?v=3800',
                alt: 'Home Furnishings Online Sofa Throws',
                price: 'From ₹999',
              },
            ],
          },
        },
        {
          component: 'media-partners',
          section: {
            title: 'Wooden Street In the News',
            description: 'Discover how we’re making headlines',
            image: '/images/home-new1/media-partner-logo.jpg',
            cta: {
              label: 'View All Media',
              href: '/media',
            },
            items: [
              {
                title:
                  'Wooden Street Achieves the Milestone of having Successful 100 Stores',
                label:
                  'Wooden Street, India’s leading omnichannel brand for premium furniture and home décor, is proud to announce the opening of its 100th store in the City of Lakes, Udaipur.',
                href: 'https://www.woodenstreet.com/media',
                image: '/images/home-new1/media-1.jpg',
                alt: 'Woodenstreet Achieves Milestone',
              },
              {
                title:
                  'Wooden Street Diversifies With Penguin Sleep Mattress Brand Launch',
                label:
                  'Home furniture and furnishing brand Wooden Street has announced the launch of its new in-house vertical, Penguin Sleep, marking the brand’s entry into the sleep solutions segment.',
                href: 'https://www.woodenstreet.com/media',
                image: '/images/home-new1/media-2.jpg',
                alt: 'Penguin Sleep Mattress Brand Launch',
              },
            ],
          },
        },
        {
          component: 'customer-reviews',
          section: {
            title: 'Their Words, Our Pride',
            description: 'Hear It From Our Happy Customers',
            cta: {
              label: 'View All',
              href: '/customer-stories',
            },
            items: [
              {
                userInfo: 'Mr. Manish Gadhvi',
                city: 'Bengaluru',
                rating: 4,
                title: 'Mr. Manish Gadhvi, CEO of Funds India in B2B Design',
                video: 'eD0ZIy1xxYE',
                image:
                  'https://i.ytimg.com/vi/eD0ZIy1xxYE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCm_ouydrDceq1kro9kLP5uoUY-IA',
                alt: 'Office Interior furniture online India',
                testimonial:
                  'Mr. Manish Gadhvi, CEO of Funds India in B2B Design, was looking for office furniture that doesn’t give the traditional boring vibes. And here, he got the desired fun-filled, vibrant office furniture. Impressed by the modern appeal and comfort of every piece, he also liked the coordination, delivery, and overall services of our team.',
              },
              {
                userInfo: 'Ms. Aarti Rajendra Shetty',
                city: 'Bengaluru',
                rating: 5,
                title: 'Model Flat Furnished by Ms. Aarti Rajendra Shetty',
                video: '6D88bEsJ_vU',
                image:
                  'https://i.ytimg.com/vi/6D88bEsJ_vU/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCB5ciLXV7-PlLOF8DLnZ74R1B74g',
                alt: 'Wooden Furniture Online India',
                testimonial:
                  'Ms. Aarti Rajendra Shetty furnished the model flat of ‘Disha Pursuit of Elements’. From living room to master bedroom, green room to guest bedroom, every room was decorated and styled with our exclusive furniture collection. She was impressed by the design elements and the overall comfort of every piece.',
              },
              {
                userInfo: 'Mr. Sudheer KK and Sreedevi Madhavan',
                city: 'Bengaluru',
                rating: 4,
                title:
                  'Delightful Shopping Experience by Mr. Sudheer KK and Sreedevi Madhavan',
                video: 'VKJC6i-_nxE',
                image:
                  'https://i.ytimg.com/vi/VKJC6i-_nxE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBMvps00yXQmg8ic7bAoirJEz99Cw',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'Mr. Sudheer Kumar KK and Sreedevi Madhavan, after visiting our showroom, liked our collection in just one glance. Since they chose to buy from us, they were delighted with their entire shopping experience. The services of our team and their assistance in home decor were loved by them.',
              },
              {
                userInfo: 'Mr. and Mrs. Karlekar',
                city: 'Bengaluru',
                rating: 4,
                title: 'Furniture Shopping by Mr. and Mrs. Karlekar',
                video: '5VSS9dXwBD4',
                image:
                  'https://i.ytimg.com/vi/5VSS9dXwBD4/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLD0m3qyq6-ZrlHXXYA60D8tNDth3A',
                alt: 'wooden study table',
                testimonial:
                  'The moment Mr. and Mrs. Karlekar walked into the store, they instantly fell in love with the sofa set. To furnish their living room, they also bought an accent chair and bench, which they loved due to their design and functionality. Moreover, the extendable dining table set was the perfect space-savvy purchase for them.',
              },
              {
                userInfo: 'Mr. Prashant Joseph and Mrs. Clara Kurian',
                city: 'Bengaluru',
                rating: 5,
                title:
                  'Furniture Shopping by Mr. Prashant Joseph and Mrs. Clara Kurian',
                video: 'temX3SPOkiE',
                image:
                  'https://i.ytimg.com/vi/temX3SPOkiE/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLABjSbpj-jeLm82UfEiweMHgRN34Q',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'Mr. Prashant Joseph and Mrs. Clara Kurian enjoyed shopping with us due to our exclusive and trendy furniture. What they loved the most is our functional and space-efficient furniture that created a whole complementary look in the dining room, living room, and bedroom. From finish to material, every element made their purchase exceptional.',
              },
              {
                userInfo: 'Mr. Vivek and Mrs. Jigyasa Agrawal',
                city: 'Bengaluru',
                rating: 5,
                title:
                  'Furniture Shopping by Mr. Vivek and Mrs. Jigyasa Agrawal',
                video: 'jEBQLH_aq6Q',
                image:
                  'https://i.ytimg.com/vi/jEBQLH_aq6Q/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBmxrV4_20uxt3hpfECSUGNKk3Tzw',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'With our interior design services, Mr. and Mrs. Agrawal were mesmerized; right from the entrance, you can see how beautifully we transformed their living room, master bedroom, modular kitchen, and kids bedroom. Be it lighting, color grading, functionality, and design, each element came together to create a space they truly adored.',
              },
              {
                userInfo: 'Mr. Shravanth and Mrs. Swarnlata',
                city: 'Bengaluru',
                rating: 4,
                title: 'Furniture Shopping by Mr. Shravanth and Mrs. Swarnlata',
                video: 'D6tpe1M4mqY',
                image:
                  'https://i.ytimg.com/vi/D6tpe1M4mqY/sddefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLBJXvmAk8guo2bwQR7WCp7Vve3ZcA',
                alt: 'Buy Furniture Online India',
                testimonial:
                  'For Mr. Shravanth and Mrs. Swarnlata, each item was thoughtfully designed with child-friendly, rounded edges, ensuring safety for everyone while maintaining a classy look. According to them, every single detail was perfect, and they were thrilled with the seamless blend of style and safety in their home.',
              },
            ],
          },
        },
        {
          component: 'recently-viewed',
          section: {},
        },
        {
          component: 'category-info',
          section:
            "&lt;div class=&quot;homeText&quot;&gt;&lt;h2&gt;Buy Furniture Online at Wooden Street- India's One-Stop Solution for All Your Needs&lt;/h2&gt;&lt;p&gt;A home is the most relaxing place in our life, and the furniture brings comfort to our home. Whether you want to furnish your new home or give your existing decor a new makeover, get every type of wooden furniture online in India that perfectly blends with your home decor with Wooden Street. At Wooden Street, we provide a vast collection of ready-made and customized &lt;a href=&quot;/solid-wood-furniture&quot;&gt;solid wood furniture&lt;/a&gt; online. Since 2015, Wooden Street has been serving its customers with an exciting range of home furniture products like &lt;a href=&quot;/sofa-sets&quot;&gt;sofa set&lt;/a&gt;, coffee tables, wardrobes, and dining tables, all crafted from premium-quality materials. You can also explore our exclusive home decor range, including wall art, photo frames, indoor plants, tableware, glassware, kitchen organizers, and many more. Whether classy or minimalist, we offer you a massive variety of online furniture. Our various designs, dimensions, colors, and finish options make us one of India's best online furniture sites. From modern to traditional styles, contemporary to industrial ones, we provide every type of modern furniture online to match your home needs. Our craftsmen know your home furniture preference; thus, our website curates furniture of different sizes, whether space-saving or huge. Take a pick from our exquisite collection of home furniture online or get it customized as per your requirements; everything is possible at Wooden Street.&lt;/p&gt;&lt;h2&gt;Check out Various Furniture Materials Available at Wooden Street&lt;/h2&gt;&lt;p&gt;At Wooden Street, one can find a range of furniture materials in our collection. Each type of material, be it wood or metal, has its own distinctive beauty and quality. Here, we have a list of furniture materials from which you can pick the best one that blends in with your needs and comfort:&amp;nbsp;&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Sheesham Wood&lt;/h3&gt; Sheesham is a type of Indian rosewood that is a trendy pick for home furniture. It is very dense and strong, making it ideal for pieces that need high strength. Sheesham wood has a deep reddish-brown color with darker streaks all over the surface. Because of its sophisticated look, it is often used for bedroom and office furniture. Sheesham furniture can be left unfinished or stained to create a unique appearance. Due to its durability, traditional Indian furniture is mostly made from sheesham wood.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Mango Wood&lt;/h3&gt; Mango wood is another popular choice for furniture in India. It is a hardwood known for its strength and density. It is often used for heavy furniture, such as cabinets or wardrobes. Mango wood has a light-colored appearance and beautiful grain patterns. Mango furniture is often finished with a light stain to reveal its natural beauty. At Wooden Street, you can find the most unique designs of wooden furniture crafted with mango wood in our collection.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Teak Wood&lt;/h3&gt; Teak is the most popular type of wood for furniture in India. It is known for its durability and natural resistance to moisture and decay. Due to its durability, teak furniture is perfect for indoor and outdoor use. It has a beautiful golden brown appearance that gets deeper if left untreated. At Wooden Street, you can find the most attractive and sophisticated furniture designs crafted with teak wood. You can also find our teak wood furniture pieces blended with brass and rattan cane, offering a unique appearance.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Engineered Wood&lt;/h3&gt; If you enjoy the sleekness that comes with simplicity, engineered wood will be the right choice for your home. They are versatile and neat and blend style and comfort while fitting into your budget. Engineered wood is perfect for giving your home a comfortable and functional makeover. So, if you are looking for an economical way to upgrade your sleeping space, look no further than engineered wood furniture!&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Ash Wood&lt;/h3&gt; Ash wood is known for its strength, flexibility, and timeless appeal. With a smooth texture and light color tone, this can bring a sense of warmth and elegance to furniture. Known for its durability, ash wood is genrally used for crafting stylish chairs, tables, as well as cabinets. At Wooden Street, our ash wood collection reflects refined craftsmanship, blending natural beauty with modern design for furniture that lasts through years of use.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Select from the Wide Range of Furniture Online at Wooden Street&lt;/h2&gt;&lt;p&gt;Keeping up with the needs of modern homes, we design artistic wooden furniture units with various functional features. Not only do they offer you comfort, but they also give a complete makeover to your spaces. Just like a home is crafted with different rooms, our furniture collection is also curated with furniture for different rooms, such as:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Living Room&lt;/h3&gt; The Living Room is the heart of our home. So, decorating it with attractive furniture designs that capture everyone's sight is essential. At Wooden Street, you will find a wonderful collection of breathtaking pieces perfect for styling the living room. Whether you are looking for chairs, such as lounge chairs, rocking chairs, sofa chairs, folding chairs, or &lt;a href=&quot;/recliners&quot; target=&quot;_blank&quot;&gt;recliner&lt;/a&gt;, you name it, and we have it in our collection. Our extensive collection of living room furniture online offers wide range of sofa, fabric sofa, center and &lt;a href=&quot;/coffee-tables&quot;&gt;coffee table for living room&lt;/a&gt;, couches, bookshelves, &lt;a href=&quot;/rugs-and-carpets&quot;&gt;carpets&lt;/a&gt;, artificial flowers, wall shelves, and many more designer furniture. Additionally, our stylish &lt;a href=&quot;/tv-units&quot;&gt;TV units&lt;/a&gt; and &lt;a href=&quot;/sofa-cum-beds&quot;&gt;Sofa Cum Bed&lt;/a&gt; are a perfect fit for any living room, providing both functionality and aesthetic appeal.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Bedroom&lt;/h3&gt; Everyone needs a comfortable bedroom. Who doesn't want a bed that is utterly comfortable and looks ravishing at the same time? We have all the furniture you need for a well-equipped bedroom, like a bed with storage, &lt;a href=&quot;/single-beds&quot; target=&quot;_blank&quot;&gt;single bed&lt;/a&gt;, &lt;a href=&quot;/double-beds&quot; target=&quot;_blank&quot;&gt;double bed&lt;/a&gt;, &lt;a href=&quot;/divan-beds&quot; target=&quot;_blank&quot;&gt;divan bed&lt;/a&gt;, &lt;a href=&quot;/dressing-tables&quot; target=&quot;_blank&quot;&gt;dressing table&lt;/a&gt;, &lt;a href=&quot;/bunk-beds&quot; target=&quot;_blank&quot;&gt;bunk bed&lt;/a&gt;, and &lt;a href=&quot;/wardrobes&quot; target=&quot;_blank&quot;&gt;Wardrobe&lt;/a&gt;. Wooden Street is your one-stop destination if you are looking to &lt;a href=&quot;/beds&quot; target=&quot;_blank&quot;&gt;buy a bed online&lt;/a&gt;. Do not forget the other accessories, such as &lt;a href=&quot;/mattress-online&quot; target=&quot;_blank&quot;&gt;mattresses&lt;/a&gt; and &lt;a href=&quot;/cushions&quot;&gt;cushions&lt;/a&gt;.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Dining Room&lt;/h3&gt; A happy meal time can be relished in the dining area of the house. A room occupied with a chic &lt;a href=&quot;/dining-tables&quot; target=&quot;_blank&quot;&gt;dining table&lt;/a&gt;, &lt;a href=&quot;/dining-chairs&quot; target=&quot;_blank&quot;&gt;dining chairs&lt;/a&gt;, &lt;a href=&quot;/kitchen-cabinets&quot; target=&quot;_blank&quot;&gt;kitchen cabinets&lt;/a&gt;, &lt;a href=&quot;/crockery-units&quot; target=&quot;_blank&quot;&gt;crockery units&lt;/a&gt;, wooden trays, &lt;a href=&quot;/folding-dining-table-sets&quot; target=&quot;_blank&quot;&gt;folding dining tables&lt;/a&gt;, and sideboards makes it a complete one for a perfect wine and dine. So, when it comes to meals, Wooden Street is ready to make them complete.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Study Room&lt;/h3&gt; An exclusive range of study room furniture is available at Wooden Street for your determined and unending study sessions. Here, you will get furniture that complies with your needs without acquiring much space. To make your study sessions fun, We have multifunctional furniture pieces, like &lt;a href=&quot;/folding-study-table&quot; target=&quot;_blank&quot;&gt;foldable study tables&lt;/a&gt;, &lt;a href=&quot;/bookshelves&quot; target=&quot;_blank&quot;&gt;bookshelves&lt;/a&gt;, and &lt;a href=&quot;/computer-tables&quot; target=&quot;_blank&quot;&gt;computer tables&lt;/a&gt;. Transform your study room with our versatile range of &lt;a href=&quot;/study-tables&quot;&gt;study table&lt;/a&gt; and &lt;a href=&quot;/study-chairs&quot;&gt;study chairs&lt;/a&gt;, designed for comfort and productivity.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Kids Room&lt;/h3&gt; Even your kid's room must be well-decorated with vibrant and attractive pieces. With our wide range of kid's furniture, such as &lt;a href=&quot;/kids-beds&quot; target=&quot;_blank&quot;&gt;kids bed&lt;/a&gt;, wardrobes, and study tables, you can get the perfect designs to bring a vibrant charm to your little one's room. Shopping for your kid's room won't be a tedious task, as you will find a complete range of exclusive modern furniture for kids only at Wooden Street.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Office Furniture&lt;/h3&gt; Every piece of furniture is versatile enough to be used anywhere around your house as you like, but that's not the case with office furniture. Our office furniture would be perfect for showcasing the utmost functionality and versatility with its ergonomic and multi-functional design. We have different types of office furniture that would make the most of your workspace in terms of comfort and functionality. Get an exclusive range of &lt;a href=&quot;/office-chairs&quot;&gt;office chairs&lt;/a&gt;, &lt;a href=&quot;/office-tables&quot;&gt;office tables&lt;/a&gt;, &lt;a href=&quot;/computer-chairs&quot;&gt;computer chair&lt;/a&gt;, &lt;a href=&quot;/executive-chair&quot;&gt;executive chair&lt;/a&gt;, &lt;a href=&quot;/ergonomic-chair&quot;&gt;ergonomic chair&lt;/a&gt;, &lt;a href=&quot;/revolving-chair&quot;&gt;revolving chair&lt;/a&gt;, and &lt;a href=&quot;/office-sofas&quot;&gt;office sofa&lt;/a&gt; from Wooden Street to make your office spaces more functional and fun.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Outdoor Furniture&lt;/h3&gt; Not just your home, but your patios and garden need furniture, too. Wooden Street has an exclusive range of outdoor and garden furniture, including planters, outdoor tables, outdoor chairs, and swing chairs. Additionally, you can also get pet houses on our website.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Decor&lt;/h3&gt; Some sparks are still missing after selecting the right furniture online, which can be added to our &lt;a href=&quot;/home-decors&quot;&gt;home decor&lt;/a&gt; items. Whether showing your beautiful moments, spreading natural vibes, serving your guests, or brightening your home, options like photo frames, indoor plants, tableware, lamps, &lt;a href=&quot;/wall-mirrors&quot; target=&quot;_blank&quot;&gt;wall mirrors,&lt;/a&gt; and many more await you. You can also browse our new &lt;a href=&quot;/gift&quot;&gt;gifts&lt;/a&gt; section at our website and furniture stores in India.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Entryway &amp;amp; Foyer&lt;/h3&gt; Entryways &amp;amp; foyer are essential areas of any house. They play a significant role in setting an environment or aura for your home. For casting a notable ‘first impression’ of your home décor, you can explore a wide range of entryway furniture on Wooden Street. Here, you can find a lot of attractive &lt;a href=&quot;/shoe-racks&quot;&gt;shoe rack&lt;/a&gt;, benches, and console tables that reflect your foyer's organized and elegant look.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Restaurant Furniture&lt;/h3&gt; Besides &lt;strong&gt;house furniture&lt;/strong&gt;, we also deal with commercial units. The entire restaurant unit, such as the hotel table, hotel chairs, bar stool, bar trolley, kitchen racks, and hotel beds, is available here for you to choose from. Whether single or bulk, get affordable prices for all the restaurant furniture at our store and furniture websites.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Explore Different Products at Wooden Street for Your Home Haven&lt;/h2&gt;&lt;p&gt;Wooden Street houses an extensive range of home furniture and furnishings in various designs to meet everyone's taste in home decor. You can understand our designs ' diversity once you visit our furniture store or check our website. Here's a list of categories that you can explore at our furniture stores and website:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;h3&gt;Furniture&lt;/h3&gt; Whether for home, office, or hotel, Wooden Street has every kind of furniture online to offer your space functional beauty and usability. From fabric sofa sets to spacious wooden cabinets, you name it, and we are sure to offer you the best from our website. Please scroll up to explore our high-quality and affordable range of furniture from India's finest online furniture stores.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Decor&lt;/h3&gt; By visiting our furniture stores or checking out our website, you can explore how elegantly our home decor can bring a beautiful change to your space while on a budget. From aesthetic wall decor to vibrant indoor planters, there is a lot you can do minimally to make your space look luxurious while keeping the view subtle. Our home decor items can add functionality and charm by pairing them up with your house furniture. Whether showing your beautiful moments, spreading natural vibes, serving your guests, or brightening your home, options like photo frames, indoor plants, tableware, lamps, wall mirrors, and many more things await you. You can also browse our new gifts section on our website and at furniture stores in India.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Home Furnishing&lt;/h3&gt; At Wooden Street, you can find the most luxurious and finest quality furnishings. We have many options to explore from velvety curtains to unique cushion covers. Our attractive furnishing items can help you decorate your space according to your preferences without blowing your budget.&amp;nbsp;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Lamps and Lights&lt;/h3&gt; Lighting is crucial in creating a comforting and engaging ambiance for your space. Choosing the right type of lighting can be tough, but with our wide range of attractive lamps and lighting, one can easily find what they are looking for. From lamps to chandeliers to designer indoor lights, there is a lot you can do to create drama and depth for your home with our wide range of lamps and lights.;&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Outdoor Furniture&lt;/h3&gt; If you have an outdoor space like a garden, backyard, or balcony, there are many ways to make it feel fresh, comfortable, and stylish. Wooden Street has the most affordable and durable outdoor furniture and decor items. We have various options, such as outdoor chairs, tables, and swings, to help you create a designer ambiance for your outdoor retreats.&lt;/li&gt;&lt;li&gt;&lt;h3&gt;Mattresses&lt;/h3&gt; Like any other furniture, mattresses are a crucial investment that will serve you long. At Wooden Street, you will find the best mattresses and top-quality brands,  including options like &lt;a href=&quot;/foldable-mattresses&quot;&gt;foldable mattress&lt;/a&gt; and &lt;a href=&quot;/latex-mattress&quot;&gt;latex mattress&lt;/a&gt;, ensuring the finest comfort for your relaxed sleeping experience. We offer the finest comfort for your relaxed sleeping experience, making us one of India's best online furniture sites. &lt;/li&gt;&lt;li&gt;&lt;h3&gt;Modular Kitchen&lt;/h3&gt; Modular convenience is the need of the hour. Do you know which part of the house is best to modify completely for smooth convenience and spacious storage? A kitchen! Investing in a modular kitchen design is the best decision to double the beauty and utility of your space. Whatever requirements you have, Wooden Street is ready to align with your modular needs and our modular kitchen designs.&amp;nbsp;&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Different Types of Fabric Available for Upholstery at Wooden Street&lt;/h2&gt;&lt;p&gt;Wooden Street believes in providing the best quality upholstery for your furniture. When selecting the perfect fabric to add extra comfort and style to your home furniture, we offer a wide range of options to cater to your preferences. Here are some of the different types of upholstery fabrics available at Wooden Street:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Cotton Fabric&lt;br&gt;&lt;/strong&gt;Firstly, we have the classic Cotton fabric. This material is known for its durability and ease of maintenance. Cotton is a natural fiber, perfect for households with pets or children. It is also an eco-friendly option, as it is biodegradable and renewable. Our cotton fabric comes in various colors, textures, and prints, ensuring you find the perfect match for your decor style and taste.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Velvet Fabric&lt;br&gt;&lt;/strong&gt;Next, we have the luxurious Velvet fabric. This soft and plush fabric is perfect for adding an element of luxury and elegance to your space. It is a popular choice for formal living rooms or elegant bedrooms. Our velvet fabric furniture comes in a range of jewel tones and neutral hues to create a glamorous and inviting space.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Leatherette Fabric&lt;br&gt;&lt;/strong&gt;Leatherette Fabric is a perfect pick for those who love the look of leather but want an affordable and sustainable option. It is durable and easy to clean, making it a practical choice for high-traffic areas. Our leatherette fabric comes in various colors, including classic black and brown, and more vibrant shades like red and blue.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Things to Consider Before Buying Furniture Online&lt;/h2&gt;&lt;p&gt;Are you looking for a furniture change in your home decor? It is essential to consider various factors before making a decision. Buying furniture online can be a convenient and rewarding experience if you consider these factors before buying:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Material&lt;/strong&gt; Check the product description to understand the material used in the furniture. Look for the product overview to learn about the quality of craftsmanship, durability, and finishes.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Design&lt;/strong&gt;: Choose the perfect design that complements your existing decor and fits your style. Look for product images displayed on the website. You can also check the customer reviews to understand the furniture design better.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Color&lt;/strong&gt;: Color is an essential factor to consider when purchasing home furniture online. Pick a color elegantly suits your home's aesthetics according to your decor style. Look for detailed images of the furniture you want to buy to understand the color combinations better.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Size&lt;/strong&gt;: Before buying your desired furniture online, you should look for measurements provided by the seller. Also, consider the space you want your furniture to fit in your home and the dimensions of your doorways, staircases, and hallways for easy delivery and assembly.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Price&lt;/strong&gt;: Keep a balance between the quality and price of the furniture you want to buy. You can use sales, discounts, and promotions at festivals and occasions. Remember, price is essential, so ensure you get a fair deal.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Reviews&lt;/strong&gt;: It is a valuable source of information when purchasing furniture online. The real-life experiences of customers regarding the quality, comfort, durability, and assembly process can be helpful.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Warranty&lt;/strong&gt;: Determine whether the warranty offers repair, replacement, or a refund. It would help if you understood what the warranty covers, so be sure to ask about this when you buy furniture online.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Payment&lt;/strong&gt;: Please ensure that the website uses secure payment methods before paying for your furniture online. It should protect your financial information, and you should double-check your order details before making any payments.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;How to Care and Clean Your Furniture to Make It Last Long?&lt;/h2&gt;&lt;p&gt;There are a few key things that you need to consider to keep your home furniture looking its best.&lt;/p&gt;&lt;ol&gt;&lt;li&gt;First, dust your furniture regularly with a soft, clean cloth. You can also use a vacuum with a soft brush attachment on a low setting to remove any dust that's hard to reach.&lt;/li&gt;&lt;li&gt;Next, once or twice a month, you will want to give your furniture a more thorough cleaning. You can do this by mixing water and white vinegar equally in a spray bottle and lightly misting it on the surface of your furniture. Wipe it down with a clean, dry cloth afterward.&lt;/li&gt;&lt;li&gt;To protect your furniture from scratches and everyday wear and tear, consider investing in felt pads for the feet of chairs and tables. You can find these at your nearest hardware store. Peel off the adhesive backing and stick it to the bottoms of your furniture legs.&lt;/li&gt;&lt;li&gt;You can also call for professional services to inspect your furniture completely. This will help you maintain your &lt;strong&gt;house furniture&lt;/strong&gt; effectively and reliably.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Why Investing in High-Quality Furniture Matters?&lt;/h2&gt;&lt;p&gt;When investing in furniture online, it is essential to choose from high-quality options that can make various aspects of your life easier. Wooden Street stands out in the crowd because it continues to serve its sole purpose over time, i.e., to deliver premium quality and a diverse range of products. Here's why investing in our premium furniture online matters:&lt;/p&gt;&lt;ol&gt;&lt;li&gt;&lt;strong&gt;Durability and Functionality&lt;br&gt;&lt;/strong&gt;Durability is critical when buying furniture online because it ensures a longer lifespan, cost efficiency, and effective performance. Wooden Street, being the best online furniture shopping platform, extends beyond basic functionality. We believe in shaping the overall quality of living or working spaces by influencing aesthetics and offering long-term economic and emotional benefits.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Comfort and Style&lt;br&gt;&lt;/strong&gt;Investing in online home furniture that combines comfort and style contributes to a more pleasant lifestyle and promotes relaxation and productivity. Wooden Street presents various furniture and furnishings in various designs to meet every taste. If you are also searching for the ‘best furniture shop near me’, head towards our convenience stores for a comfortable shopping experience.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Low Maintenance Cost&lt;br&gt;&lt;/strong&gt;Although furniture may initially seem expensive, it often pays off in the long run. You must select well-designed, durable furniture that ensures a positive and hassle-free user experience. Wooden Street provides home furniture online with timeless designs that prevent the need for frequent updates and renovations. Our furniture serves a functional purpose by providing overall satisfaction.&lt;/li&gt;&lt;li&gt;&lt;strong&gt;Long-Term and Cost Saving&amp;nbsp;&lt;br&gt;&lt;/strong&gt;Buying furniture online is a one-time investment that provides daily comfort and timeless elegance. Home decor somehow reflects your style and tastes. So, to give your home durable furniture that maintains its structural integrity over time, invest in furniture that offers lasting durability.&lt;/li&gt;&lt;/ol&gt;&lt;h2&gt;Wooden Street Experience Stores: Spot Our Presence PAN INDIA&lt;/h2&gt;&lt;p&gt;Wooden Street aims to reach every nook and corner of India by providing the finest quality furniture and decor at a valuable price. We have &lt;strong&gt;100+ experience stores&lt;/strong&gt; all over India and are sure to double the count soon.&lt;/p&gt;&lt;p&gt;Quality and design diversity are difficult to find in India while furniture shopping. It's a tough call to rely on just any brand. Wooden Street stands out from the crowd because of its experience and expertise in furniture design. Wooden Street aims to restore India to a place where natural resources are provided for all.&lt;/p&gt;&lt;p&gt;Having natural essence in your home helps you appreciate the time you enjoy living. Hence, our wooden furniture has been crafted with the utmost minimalism and sturdiness to help you sustain it for a long time. The Wooden Street furniture store or website offers a wide range of affordable furniture designs crafted with premium quality material. We miss out on nothing, so visit us by searching for the best furniture shop near me, and we are sure to pop up on your list. Our website is also great for exploring what we have for you! From furniture to furnishings to home decor, we have it all!&amp;nbsp;&lt;/p&gt;&lt;h2&gt;Buy Amazing Furniture Online at Affordable Prices from Wooden Street&lt;/h2&gt;&lt;p&gt;Buying home furniture online that is high quality and affordable is a difficult task. Many people think it's a considerable investment and settle up with what they have. Wooden Street understands this and ensures no one will be disappointed at India's finest furniture online store. Browse any category, either the living room, dining room, bedroom, study room, outdoor furniture, or even home furnishings, and we will offer premium quality home furniture at reasonable prices. Trust us with your furniture styles and preferences, and buy beautiful furniture online at Wooden Street without worrying about the prices. Our seasonal discounts and deals add affordability to your purchase, ensuring you get the best value-for-money furniture for your home.&lt;/p&gt; &lt;/div&gt;",
        },
      ],
    };
    return {
      props: {
        isMobile: isMobile,
        data: data,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

interface HomePageProps {
  isMobile: boolean;
  data: any;
}

const Home: NextPageWithLayout<HomePageProps> = ({ isMobile, data }) => {
  const schemaGtm = extractAndParseSchemas(data?.seo?.jsonLdData, 202);
  const currentData = isMobile ? data?.mobile : data?.desktop;
  const recentProducts = useRecentProducts();
  //const { data: unbxdData } = useUnbxdRecommendations({ pageType: 'HOME' });
  const currentComponentMap: any = {
    'category-grid': CategoryGrid,
    'hero-swiper': HeroSwiper,
    'product-video-carousel': ProductVideoCarousel,
    'product-carousel': ProductCarousel,
    'category-showcase': CategoryShowcase,
    'festive-collection': Festivecollection,
    'mid-banners': Midbannerslider,
    'shop-by-categories': ShopByCategories,
    'usp-strip': Usps,
    'experience-stores': StoresInIndia,
    'media-partners': MediaPartners,
    'customer-reviews': HappyWords,
    'category-info': CategoryText,
    'recently-viewed': (props: any) => (
      <LazyLoadComponent>
        <ProductSliderSection
          {...props}
          title="Recently Viewed Products"
          products={recentProducts}
        />
      </LazyLoadComponent>
    ),
    'store-banner': (props: any) => <StoreDiscount {...props} />,
    // 'product-carousel-client': (props: any) => {
    //   const unbxdProducts = unbxdData?.[0]?.products || [];
    //   if (unbxdProducts?.length == 0) return null;
    //   return (
    //     <ProductCarousel
    //       {...props}
    //       items={{
    //         ...props.items,
    //         products: unbxdProducts,
    //       }}
    //     />
    //   );
    // },
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq?.('track', 'PageView');
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <HocHead seo={data?.seo} />
      <div className="home-wrapper bg-white">
        {currentData?.map((section: any, index: number) => {
          const Component = currentComponentMap[section.component];
          if (Component) {
            return typeof Component === 'function' ? (
              <Component
                key={index}
                items={section.section}
                isMobile={isMobile}
              />
            ) : (
              React.cloneElement(Component, {
                key: index,
                items: section.section,
                isMobile,
              })
            );
          }
          return null;
        })}

        {!isMobile && <ScrollToTopButton />}
      </div>
      {schemaGtm.length > 0 &&
        schemaGtm.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema, null, 2),
            }}
          />
        ))}
    </>
  );
};

Home.getLayout = function getLayout(page: ReactElement, data: any) {
  const isMobile = data?.isMobile ?? false;
  const currentData = isMobile ? data?.data?.mobile : data?.data?.desktop;
  const categoryInfo = currentData?.find(
    (item: any) => item.component === 'category-info-footer'
  );
  return (
    <Layout data={{ infoData: categoryInfo, isMobile: isMobile }}>
      {page}
    </Layout>
  );
};

export default Home;
