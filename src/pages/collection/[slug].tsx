import ScrollToTopButton from '@/components/common/ScrollTop';
import HocHead from '@/components/HOC/HocHead';
import HeroSwiper from '@/components/luxury-furniture/HeroSwiper';
import AboutCollection from '@/components/luxury-furniture/information-page-components/about-collection';
import AllCollection from '@/components/luxury-furniture/information-page-components/all-collection';
import Collection from '@/components/luxury-furniture/information-page-components/collection';
import DesignProcess from '@/components/luxury-furniture/information-page-components/design-process';
import EmblaSwiper from '@/components/luxury-furniture/information-page-components/embla-swiper';
import ProductCard from '@/components/luxury-furniture/information-page-components/product-details-card';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { ReactElement, useEffect } from 'react';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const data: any = await apiService.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landingpage/313`,
      {}
    );
    if (data.code !== 200) {
      return { notFound: true };
    }
    return {
      props: {
        data: data?.data,
        isMobile,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

interface luxuryPageProps {
  isMobile: boolean;
  data: any;
}

const products = {
  udaipur: {
    banner:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-furniture/luxury-banner.jpg`,
    bannermobile:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-furniture/luxury-banner-m.jpg`,
    title: 'The Udaipur Collection',
    description: `Rooted in the serene beauty of Udaipur, this collection blends graceful forms with rich textures. A lasting ode to regal charm, seamlessly crafted to embrace the spirit of modern living.`,
    about: {
      subtitle: 'Udaipur Woven in Wood',
      desc: 'Inspired by Udaipur’s palaces, lakes, gardens, and mountains, this collection blends sculpted silhouettes with rich wood grains and flawless finishes.\n The palette reflects sandstone warmth, serene blues, lush greens, and deep Aravalli emeralds, bringing royal elegance into modern homes.',
      image: 'data/ws-nextjs/luxury-furniture/collection-page/mid-banner1.png',
    },
    process: {
      subtitle: 'Artistry with a Modern Lens',
      desc: 'Every collection starts as a spark shaped by the designer’s vision, unfolding through palettes, fabrics, and concepts inspired by trends and customer desires.\n From detail to finish, each element is refined with care, creating beauty and lasting quality.',
      image: 'data/ws-nextjs/luxury-furniture/collection-page/mid-banner2.png',
    },
    collection: [
      {
        name: 'Heritage Floral Arm Chair',
        price: '₹22,989',
        original_price: '₹34,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Heritage+Chair/Heritage+Single+Chair/Red/18-810x702.jpg`,
        url: '/product/heritage-floral-printed-fabric-sheesham-wood-arm-chair-with-brass-nails-detailing-one-piece-red',
      },
      {
        name: 'Rajsi 3 Seater Sofa',
        price: '₹60,399',
        original_price: '₹1,00,262',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/fabric-sofa/clary-3-seater-curved-sofa-cotton/new-logo/20-810x702.jpg`,
        url: '/product/rajsi-3-seater-sofa-cotton-persian-plum',
      },
      {
        name: 'Samiha End Table',
        price: '₹9,949',
        original_price: '₹16,515',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/side-end-table/samiha-sheesham-wood-side-and-end-table/black-finish/new-logo/1-810x702.jpg`,
        url: '/product/samiha-sheesham-wood-side-and-end-table-black-finish',
      },
      {
        name: 'Virasat Wood Sofa Bench',
        price: '₹16,599',
        original_price: '₹26,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Kyoto-Bench/Green-Stripes/2-810x702.jpg`,
        url: '/product/virasat-cushioned-seat-hand-carved-sheesham-wood-sofa-bench-teak-finish-green-stripes',
      },
    ],
    products: [
      [
        {
          title: 'HERITAGE ARM CHAIR',
          subtitle: 'A Throne of Tradition',
          description: `Rooted in regal tradition, this chair is a celebration of timeless craft.
            The floral jaal upholstery breathes life into every petal, while the hand-carved accents whisper stories of royal chambers.\n
            Draped in rich leatherette and crowned with a bold black finish, it is both statement and sanctuary — where the elegance of the past embraces the comfort of the present.`,
          price: { current: '₹22,989', original: '₹34,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Heritage+Chair/Heritage+Single+Chair/Red/17.jpg`,
            alt: 'Heritage Chair',
          },
          url: '/product/heritage-floral-printed-fabric-sheesham-wood-arm-chair-with-brass-nails-detailing-one-piece-red',
        },
        {
          title: 'UDAYA ARM CHAIR',
          subtitle: 'Udaipur’s Morning Grace',
          description: `Drawing its name from Udaya — the rising light — and its soul from the timeless city of Udaipur, this chair is where tradition greets a new day.\n
          The soft green and off-white stripes echo calm mornings, while carved wooden details and graceful arms bring royal character to life. A quiet celebration of heritage and hope, the Udaya Chair offers a seat in elegance — gently elevated by its roots.`,
          price: { current: '₹18,989', original: '₹39,822' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Udaya+Lounge+Chair/101.jpg`,
            alt: 'Udaya Arm Chair',
          },
          url: '/product/udaya-sheesham-wood-arm-chair-green-stripe-teak-finish',
        },
        {
          title: 'AADRIKA LOUNGE CHAIR',
          subtitle: 'The Mountain’s Poise',
          description: `Aadrika — born of the mountains — stands tall in quiet strength and sculpted elegance. With every carved curve and grounded form, it pays homage to the enduring spirit of the earth and the regal heritage of Udaipur.\n
          Wrapped in tradition, yet timeless in appeal, this chair brings to your space the stillness of stone, the grace of craftsmanship, and the presence of a throne rooted in nature.`,
          price: { current: '₹24,989', original: '₹34,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/arm-chairs/aadrika-sheesham-wood-arm-chair-teak-finish/new-logo/4.jpg`,
            alt: 'Aadrika Chairs',
          },
          url: '/product/aadrika-sheesham-wood-arm-chair-sand-beige-teak-finish',
        },
      ],
      [
        {
          title: 'RAJSI Sofa',
          subtitle: 'Majestic Maroon',
          description:
            'With its plush red upholstery and regal silhouette, the Rajsi Sofa brings a royal aura to your living space. A tribute to timeless design and modern luxury, it invites you to sit back in stately comfort.\n Blending rich textures with graceful contours, this statement piece transforms everyday lounging into a moment of grandeur — where elegance isn’t just seen, but felt.',
          price: { current: '₹60,399', original: '₹1,00,262' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/fabric-sofa/clary-3-seater-curved-sofa-cotton/new-logo/20-810x702.jpg`,
            alt: 'Rajsi Sofa',
          },
          url: '/product/rajsi-3-seater-sofa-cotton-persian-plum',
        },
        {
          title: 'FORRESTA 3 SEATER SOFA',
          subtitle: 'A Bloom of Elegance',
          description:
            'The floral-printed fabric blossoms with charm, bringing nature’s grace indoors. Brass-capped legs and a sturdy wooden frame add a regal modern touch. \n Wrapped in calming blue tones, it is both centerpiece and comfort zone. A perfect blend of timeless style and everyday ease.',
          price: { current: '₹32,989', original: '₹55,399' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Forresta-Wooden+Sofa/Blue-Floral/15-810x702.jpg`,
            alt: 'forresta 3 Seater Sofa',
          },
          url: '/product/forresta-3-seater-floral-printed-fabric-wooden-sofa-with-brass-cap-legs-teak-finish-irish-blue',
        },
      ],
      [
        {
          title: 'HERITAGE 6-SEATER DINING SET',
          subtitle: 'A Feast of Grace',
          description:
            'Crafted to host memories, this dining set pairs solid wood with striking blue accents. Contrasting solid and printed chairs create a visual symphony at every gathering. \n Blending timeless craft with modern flair, it is both functional and regal. A table where conversations linger as beautifully as the design itself.',
          price: { current: '₹1,52,989', original: '₹1,94,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Heritage+dining+set/6+seater/12.jpg`,
            alt: '6 Seater Dining Table sets',
          },
          url: '/product/heritage-6-seater-dining-table-set-with-contrasting-solid-printed-upholstery-chairs-blue',
        },
        {
          title: 'SAMIHA SIDE TABLE',
          subtitle: 'A Table of Nobility',
          description:
            'A whisper of Udaipur in wood — where arches echo ancient palaces, and every edge tells a story. \n Rooted in heritage yet light in spirit, this side table offers not just function, but the warmth of generous design. A soulful presence, as graceful as its name.',
          price: { current: '₹9,949', original: '₹16,515' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/side-end-table/samiha-sheesham-wood-side-and-end-table/black-finish/new-logo/2.jpg`,
            alt: 'Sahima Side Table',
          },
          url: '/product/samiha-sheesham-wood-side-and-end-table-black-finish',
        },
      ],
      [
        {
          title: 'VIRASAT BENCH',
          subtitle: 'A Seat of Legacy ',
          description:
            'Gracefully contoured with wide scrolled armrests and crafted in rich Sheesham wood, Virasat brings the poise of royal courts into your living space.  \n The soft, striped upholstery offers plush comfort, while brass accents and spindle legs lend timeless charm. Place it in your hallway, bedroom, or lounge. This bench is more than seating; it’s a heritage you bring home.',
          price: { current: '₹16,599', original: '₹26,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Kyoto-Bench/Green-Stripes/3.jpg`,
            alt: 'Virasat bench',
          },
          url: '/product/virasat-cushioned-seat-hand-carved-sheesham-wood-sofa-bench-teak-finish-green-stripes',
        },
      ],
      [
        {
          title: 'KESARTH BED',
          subtitle: 'Bloom in Grandeur',
          description:
            'The Kesarth Bed brings a touch of refreshing elegance to modern living. Its floral upholstered headboard adds softness and charm, while the solid base provides balance and strength. \n Blending comfort with character, Kesarth is crafted for those who appreciate detail in design and poise in presence — making it not just a bed, but a statement of refined tranquility in your home.',
          price: { current: '₹74,989', original: '₹99,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Eminence-Beds/Persian+Plump/NEW+3D+IMG/5.jpg`,
            alt: 'Kesarth Bed',
          },
          url: '/product/kesarth-luxe-upholstered-bed-with-high-rise-headboard-storage-queen-king-persian-plum',
        },
      ],
    ],
    allcollection: [
      {
        name: 'Heritage Floral Arm Chair',
        price: '₹22,989',
        original_price: '₹34,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Heritage+Chair/Heritage+Single+Chair/Red/18-810x702.jpg`,
        url: '/product/heritage-floral-printed-fabric-sheesham-wood-arm-chair-with-brass-nails-detailing-one-piece-red',
      },
      {
        name: 'Rajsi 3 Seater Sofa',
        price: '₹60,399',
        original_price: '₹1,00,262',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/fabric-sofa/clary-3-seater-curved-sofa-cotton/new-logo/20-810x702.jpg`,
        url: '/product/rajsi-3-seater-sofa-cotton-persian-plum',
      },

      {
        name: 'UDAYA ARM CHAIR',
        price: '₹18,989',
        original_price: '₹39,822',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Udaya+Lounge+Chair/101.jpg`,
        url: '/product/udaya-sheesham-wood-arm-chair-green-stripe-teak-finish',
      },
      {
        name: 'Samiha End Table',
        price: '₹9,949',
        original_price: '₹16,515',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/side-end-table/samiha-sheesham-wood-side-and-end-table/black-finish/new-logo/1-810x702.jpg`,
        url: '/product/samiha-sheesham-wood-side-and-end-table-black-finish',
      },
      {
        name: 'Virasat Wood Sofa Bench',
        price: '₹16,599',
        original_price: '₹26,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Kyoto-Bench/Green-Stripes/2-810x702.jpg`,
        url: '/product/virasat-cushioned-seat-hand-carved-sheesham-wood-sofa-bench-teak-finish-green-stripes',
      },
      {
        name: 'AADRIKA LOUNGE CHAIR',
        price: '₹24,989',
        original_price: '₹34,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/arm-chairs/aadrika-sheesham-wood-arm-chair-teak-finish/new-logo/4.jpg`,
        url: '/product/aadrika-sheesham-wood-arm-chair-sand-beige-teak-finish',
      },
      {
        name: 'SHANAY SIDE TABLE',
        price: '₹14,599',
        original_price: '₹24,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Shanay/Side+table+/4.jpg`,
        url: '/product/shanay-sheesham-wood-quatrz-top-side-and-end-table-teak-finish',
      },
      {
        name: 'KESARTH BED',
        price: '₹74,989',
        original_price: '₹99,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Eminence-Beds/Persian+Plump/NEW+3D+IMG/5.jpg`,
        url: '/product/kesarth-luxe-upholstered-bed-with-high-rise-headboard-storage-queen-king-persian-plum',
      },
    ],
  },
  tarash: {
    banner:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-furniture/tarash-banner.jpg`,
    bannermobile:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-beta/tarash-mobile-banner.jpg`,
    title: 'The Tarash Collection',
    description: `Rooted in craft and refined in form, TARASH is a celebration of clean geometry and timeless design. Solid wood meets hand-woven cane and subtle brass accents, shaping furniture that is modern yet enduring. Every piece reflects harmony, detail, and artistry made to be lived with.`,
    about: {
      subtitle: 'A collection for today, Heirlooms for tomorrow',
      desc: 'Combining handmade techniques of intricate cane weaving and classic fluted carving with rich Ash wood, Sheesham wood, brass accents, and luxurious upholstery, each detail reflects timeless craftsmanship. The result is a collection crafted to age with grace and grow beautifully in character.',
      image:
        'data/ws-nextjs/luxury-furniture/collection-page/tarsh-collection.png',
    },
    process: {
      subtitle: 'Artistry with a Modern Lens',
      desc: 'Every collection starts as a spark shaped by the designer’s vision, unfolding through palettes, fabrics, and concepts inspired by trends and customer desires.From detail to finish, each element is refined with care, creating beauty and lasting quality.',
      image:
        'data/ws-nextjs/luxury-furniture/collection-page/tarash-process.png',
    },
    collection: [
      {
        name: 'Tarashi Coffee Tables',
        price: '₹24,989',
        original_price: '₹39,185',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Tarashi-coffee+table/6-810x702.jpg`,
        url: '/product/tarashi-ash-wood-coffee-tables-set-of-2-teak-finish',
      },
      {
        name: 'Eterna Lounge Chair',
        price: '₹29,989',
        original_price: '₹49,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Eterna-Lounge+Chair/1-810x702.jpg`,
        url: '/product/eterna-sheesham-wood-lounge-chair-with-premium-upholstery-cane-detailing-teak-finish',
      },
      {
        name: 'Amodh Bar Cabinet',
        price: '₹29,989',
        original_price: '₹44,989',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Baltrova-Bar-cabinet+/6-810x702.jpg`,
        url: '/product/amodh-sheesham-wood-bar-cabinet-with-fluted-glass-brass-detailing-teak-finish',
      },

      {
        name: 'Tarika Book Shelf',
        price: '₹26,238',
        original_price: '₹43,555',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/book-shelves/tarika-sheesham-wood-and-cane-4-tier-book-shelf/honey/new-logo/looks/7-810x702.jpg`,
        url: '/product/tarika-sheesham-wood-and-cane-4-tier-book-shelf-honey-finish',
      },
    ],
    products: [
      [
        {
          title: 'VARNIK SOFA',
          subtitle: '3/1 Seater',
          description: `The Varnik Sofa blends refined form with luxurious comfort, its solid wood frame softened by woven cane accents. Each detail speaks of craftsmanship and grace.\n
            A timeless piece that anchors any living space with quiet sophistication.`,
          price: { current: '₹59,989', original: '₹94,989' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Varnik+Wooden+sofa/1+seater/35-810x702.jpg`,
            alt: 'Vernik Sofa',
          },
          url: '/product/varnik-1-seater-ash-wood-sofa-with-cane-accents-teak-finish-butter-cream',
        },
      ],
      [
        {
          title: 'ARITVA DINING SET',
          subtitle: 'Graceful Placement',
          description:
            'The Aritva Dining Set unites timeless design with refined textures, creating a space where moments feel memorable. Crafted with detail, it transforms everyday dining into an experience of warmth.\n A harmony of form and function, made for togetherness.',
          price: { current: '₹1,49,989', original: '₹2,39,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/dining-set/6-seater/trish-advait-6-seater-dining-table-set-with-bench/with-bench/new/new-logo/1-810x702.jpg`,
            alt: 'Aritva Dining Set',
          },
          url: '/product/aritva-teak-wood-6-seater-dining-table-set-with-bench',
        },
      ],
      [
        {
          title: 'ESTELLE TV UNIT',
          subtitle: 'Where Dreams Rest Royal',
          description:
            'The Estelle TV Unit pairs clean geometry with the natural warmth of wood, creating balance in every detail.\n A versatile piece where elegance and utility meet in effortless harmony.',
          price: { current: '₹29,989', original: '₹45,782' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/tv-units-mdf/Estelle+Mango+Wood+/NEW+3D+IMG/203-810x702.jpg`,
            alt: 'Estelle TV Unit',
          },
          url: '/product/estelle-mango-wood-and-cane-tv-unit-teak-finish',
        },
      ],
      [
        {
          title: 'SERAH BED',
          subtitle: 'Refined and Timeless',
          description:
            'The Serah Bed is a tale of craft and comfort, where hand-woven cane meets velvet in sculpted elegance. \n A timeless design that blends warmth and sophistication, creating a restful sanctuary for modern living.',
          price: { current: '₹99,989', original: '₹1,79,989' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Serah+ash+wood+bed+/Teak+Finish/203.jpg`,
            alt: 'Serah Bed',
          },
          url: '/product/serah-premium-ash-wood-bed-with-cane-velvet-headboard-drawer-storage-modular-bedside-units-king-size-teak-finish',
        },
      ],
      [
        {
          title: 'RIWAYAT WARDROBE',
          subtitle: 'A narrative passed down through generations',
          description:
            'The Riwayat Wardrobe celebrates heritage with enduring craftsmanship and timeless form. A piece that holds not just belongings but stories shaped by tradition. \n A refined expression of design that transcends generations.',
          price: { current: '₹46,989', original: '₹59,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Riwayat+Wardrobe/Teak+Finish/25.jpg`,
            alt: 'Riwayat Sheesham wood Wardrobes',
          },
          url: '/product/riwayat-sheesham-wood-wardrobe-with-cane-brass-accent-teak-finish',
        },
      ],
    ],
    allcollection: [
      {
        name: 'Varnik Ash Wood Sofa',
        price: '₹59,989',
        original_price: '₹94,989',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Varnik+Wooden+sofa/3+seater/31-810x702.jpg`,
        url: '/product/varnik-3-seater-ash-wood-sofa-with-cane-accents-teak-finish-butter-cream',
      },
      {
        name: 'Amodh Bar Cabinet',
        price: '₹29,989',
        original_price: '₹44,989',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Baltrova-Bar-cabinet+/6-810x702.jpg`,
        url: '/product/amodh-sheesham-wood-bar-cabinet-with-fluted-glass-brass-detailing-teak-finish',
      },
      {
        name: 'Tarashi Coffee Tables',
        price: '₹24,989',
        original_price: '₹39,185',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Tarashi-coffee+table/6-810x702.jpg`,
        url: '/product/tarashi-ash-wood-coffee-tables-set-of-2-teak-finish',
      },
      {
        name: 'Tarika Book Shelf',
        price: '₹26,238',
        original_price: '₹43,555',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/book-shelves/tarika-sheesham-wood-and-cane-4-tier-book-shelf/honey/new-logo/looks/7-810x702.jpg`,
        url: '/product/tarika-sheesham-wood-and-cane-4-tier-book-shelf-honey-finish',
      },
      {
        name: 'ARITVA DINING SET',
        price: '₹1,49,989',
        original_price: '₹2,39,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/dining-set/6-seater/trish-advait-6-seater-dining-table-set-with-bench/with-bench/new/new-logo/1-810x702.jpg`,
        url: '/product/aritva-teak-wood-6-seater-dining-table-set-with-bench',
      },
      {
        name: 'ESTELLE TV UNIT',
        price: '₹29,989',
        original_price: '₹45,782',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/tv-units-mdf/Estelle+Mango+Wood+/NEW+3D+IMG/203-810x702.jpg`,
        url: '/product/estelle-mango-wood-and-cane-tv-unit-teak-finish',
      },
      {
        name: 'SERAH BED',
        price: '₹99,989',
        original_price: '₹1,79,989',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Serah+ash+wood+bed+/Teak+Finish/203.jpg`,
        url: '/product/serah-premium-ash-wood-bed-with-cane-velvet-headboard-drawer-storage-modular-bedside-units-king-size-teak-finish',
      },
      {
        name: 'RIWAYAT WARDROBE',
        price: '₹46,989',
        original_price: '₹59,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Riwayat+Wardrobe/Teak+Finish/25.jpg`,
        url: '/product/riwayat-sheesham-wood-wardrobe-with-cane-brass-accent-teak-finish',
      },
    ],
  },

  aligne: {
    banner:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-furniture/aligne-collection.jpg`,
    bannermobile:
      `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-furniture/aligne-m.jpg`,
    title: 'Aligné Collection',
    description: `The Aligne collection is a study in balance—of form, function, and feeling. Inspired by refined geometry and modern restraint, each piece is a statement in alignment—crafted to bring harmony to every space.\n 
    Living . Sleep . Dining`,
    about: {
      subtitle: 'Where design meets discipline',
      desc: 'The Aligne collection brings balance, where form meets function with effortless grace. Inspired by geometry, each piece reflects modern simplicity. Created for harmony, Aligne turns living spaces into timeless elegance.',
      image:
        'data/ws-nextjs/luxury-furniture/collection-page/aligne-collection.png',
    },
    process: {
      subtitle: 'Artistry with a Modern Lens',
      desc: 'Every collection starts as a spark shaped by the designer’s vision, unfolding through palettes, fabrics, and concepts inspired by trends and customer desires. From detail to finish, each element is refined with care, creating beauty and lasting quality.',
      image:
        'data/ws-nextjs/luxury-furniture/collection-page/aligne-process.png',
    },
    collection: [
      {
        name: 'Troupe Chandigarh Chair',
        price: '₹16,738',
        original_price: '₹26,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Troupe-LoungeChair/Blue-Stripe/20-810x702.jpg`,
        url: '/product/troupe-sheesham-wood-lounge-chair-with-premium-cushion-upholstery-teak-finish-blue-stripe',
      },
      {
        name: 'Matrix L-Shape Sofa',
        price: '₹1,19,999',
        original_price: '₹1,99,198',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/fabric-sofa/matrix/right-align/New-Images/1-810x702.jpg`,
        url: '/product/matrix-l-shape-right-align-5-seater-premium-sectional-fabric-sofa-cream-brown',
      },
      {
        name: 'Samara Coffee Table',
        price: '₹26,989',
        original_price: '₹39,185',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/China+Furniture/Light/1+Sep+2023/samara-coffee-table-set-of-2/new-logo/6.jpg`,
        url: '/product/samara-marble-top-coffee-table-set-of-2',
      },
      {
        name: 'Aabha Lamp With Shelves',
        price: '₹28,989',
        original_price: '₹32,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/lamps-lighting/aabha-teakwood-and-cane-floor-lamp-with-shelves/new-logo/1-810x702.jpg`,
        url: '/product/aabha-teakwood-and-cane-floor-lamp-with-shelves',
      },
    ],
    products: [
      [
        {
          title: 'MUSE END TABLE',
          subtitle: 'Crafted for balance and beauty',
          description: `A masterful blend of geometry and detail, this end table showcases bone-inlay accents and sleek form.\n
              Quietly elegant, it brings artful grace and modern warmth to any corner.`,
          price: { current: '₹19,799', original: '₹29,799' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/jodhpur-products/internation-visa/modern-muse-geometrc-2-drawer-bone-inlay-side-table/1-810x702.jpg`,
            alt: 'Muse End Table',
          },
          url: '/product/modern-muse-geometrc-2-drawer-bone-inlay-side-table',
        },
      ],
      [
        {
          title: 'ELINA UPHOLSTERED BEDS',
          subtitle: 'Sophisticated Sleep',
          description:
            'With its plush red upholstery and regal silhouette, the RajsiSofa brings a royal aura to your living space. A tribute totimeless design and modern luxury, it invites you to sit back instately comfort. Blending rich textures with graceful contours, this statementpiece transforms everyday lounging into a moment of grandeur— where elegance isn’t just seen, but felt.',
          price: { current: '₹52,989', original: '₹77,699' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/bed-without-storage/eliana-upholstered-bed-without-storage/king-size/new-logo/1-810x702.jpg`,
            alt: 'Eliana Upholstered Bed',
          },
          url: '/product/eliana-upholstered-bed-without-storage-king-size-ginger-bread',
        },
      ],
      [
        {
          title: 'BLAIR ARM CHAIR',
          subtitle: 'Relax with elegance',
          description:
            'With soft upholstery and a warm ginger bread finish, the Blair Arm Chair offers inviting comfort and a refined look.\n Its clean lines and supportive design bring effortless charm to living spaces.',
          price: { current: '₹21,989', original: '₹32,999' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/arm-chairs/blair-arm-chair-jade-ivory/blair-arm-chair-caramel-brown/product/new-logo/1.jpg`,
            alt: 'Blair Arm Chair',
          },
          url: '/product/blair-arm-chair-ginger-bread',
        },
      ],
      [
        {
          title: 'SKYLER FULL LENGTH MIRROR',
          subtitle: 'Reflecting elegance',
          description:
            'Framed in sheesham wood with brass inlay, this mirror blends clean form with delicate detail.  \n<br></br> Tall and refined, it softly elevates any room with understated character.',
          price: { current: '₹14,299', original: '₹23,789' },
          image: {
            src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Skyler-Mirror/101.jpg`,
            alt: 'Skyler Full-Length Mirror',
          },
          url: '/product/skyler-antique-sheesham-wood-full-length-mirror-with-brass-design-walnut-finish',
        },
      ],
    ],
    first: [],
    second: [],
    third: [],
    four: [],
    five: [],
    allcollection: [
      {
        name: 'Dharaa Cabinet and Sideboard',
        price: '₹57,738',
        original_price: '₹95,845',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/cabinet-sideboards/rylan-cabinet-and-sideboard-walnut-finish/Walnut/Updated-images/new-logo/1-810x702.jpg`,
        url: '/product/dharaa-sheesham-wood-designer-cabinet-and-sideboard-with-cane-walnut-finish',
      },
      {
        name: 'Evara- Keifer Dining Table',
        price: '₹44,799',
        original_price: '₹1,08,046',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Keifer-+Evara-Dining-set/6-Seater(Grey)/233-810x702.jpg`,
        url: '/product/evara-keifer-modern-6-seater-dining-table-set-with-cushioned-chairs-grey',
      },
      {
        name: 'Wishbone-Lane Dining Set',
        price: '₹99,599',
        original_price: '₹1,65,334',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Wishbone-Lane+6+Seater+Ivory/8-810x702.jpg`,
        url: '/product/wishbone-lane-modern-6-seater-dining-set-with-premium-ivory-upholstered-chairs-marble-top',
      },
      {
        name: 'Stellon Ash Wood TV Unit',
        price: '₹39,989',
        original_price: '₹57,798',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/Stellon-TVunit/Teak-Finish/4-810x702.jpg`,
        url: '/product/stellon-premium-solid-wood-tv-unit-with-drawers-cane-brass-accents-contemporary-design-ample-storage-space-tv-media-console-suitable-for-upto-72-inches-tv-ash-wood-teak-finish',
      },
      {
        name: 'MUSE END TABLE',
        description: `A masterful blend of geometry and detail, this end table showcases bone-inlay accents and sleek form.\n
              Quietly elegant, it brings artful grace and modern warmth to any corner.`,
        price: '₹19,799',
        original_price: '₹29,799',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/jodhpur-products/internation-visa/modern-muse-geometrc-2-drawer-bone-inlay-side-table/1-810x702.jpg`,
        url: '/product/modern-muse-geometrc-2-drawer-bone-inlay-side-table',
      },
      {
        name: 'ELINA UPHOLSTERED BEDS',
        description:
          'With its plush red upholstery and regal silhouette, the RajsiSofa brings a royal aura to your living space. A tribute totimeless design and modern luxury, it invites you to sit back instately comfort. Blending rich textures with graceful contours, this statementpiece transforms everyday lounging into a moment of grandeur— where elegance isn’t just seen, but felt.',
        price: '₹52,989',
        original_price: '₹77,699',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}cache/data/bed-without-storage/eliana-upholstered-bed-without-storage/king-size/new-logo/1-810x702.jpg`,
        url: '/product/eliana-upholstered-bed-without-storage-king-size-ginger-bread',
      },
      {
        name: 'BLAIR ARM CHAIR',
        description:
          'With soft upholstery and a warm ginger bread finish, the Blair Arm Chair offers inviting comfort and a refined look.\n Its clean lines and supportive design bring effortless charm to living spaces.',
        price: '₹21,989',
        original_price: '₹32,999',
        image:
          `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/arm-chairs/blair-arm-chair-jade-ivory/blair-arm-chair-caramel-brown/product/new-logo/1.jpg`,
        url: '/product/blair-arm-chair-ginger-bread',
      },
      {
        name: 'SKYLER MIRROR',
        description:
          'Framed in sheesham wood with brass inlay, this mirror blends clean form with delicate detail.  \n<br></br> Tall and refined, it softly elevates any room with understated character.',
        price: '₹14,299',
        original_price: '₹23,789',
        image: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Skyler-Mirror/101.jpg`,
        url: '/product/skyler-antique-sheesham-wood-full-length-mirror-with-brass-design-walnut-finish',
      },
    ],
  },
};

const LuxuryPage: NextPageWithLayout<luxuryPageProps> = ({
  isMobile,
  data,
}) => {
  const router = useRouter();
  const { slug } = router.query;

  console.log('slug', slug, data);
  const currentProducts =
    slug && products[slug as keyof typeof products]
      ? products[slug as keyof typeof products]
      : [];
  console.log('currentProducts', currentProducts);
  const normalized = Array.isArray(currentProducts)
    ? {
      first: currentProducts,
      second: [],
      third: [],
      collection: [],
      products: [],
    }
    : currentProducts;
  const schemaGtm = extractAndParseSchemas(data?.seo?.jsonLdData, 202);
  // const currentData = isMobile ? data?.mobile : data?.desktop;
  // const currentComponentMap: any = {
  //   'hero-swiper': HeroSwiper,
  //   'usp-strip': Collection,
  //   'experience-stores': AboutCollection,
  //   'product-video-carousel': DesignProcess,
  // };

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
      <div className="Luxury-collection">
        <HeroSwiper product={normalized} />
        <Collection product={normalized} />

        <AboutCollection product={normalized} />
        <DesignProcess product={normalized} />

        {normalized?.products?.map((group, index) => (
          <EmblaSwiper
            key={index}
            items={group.map((p) => (
              <ProductCard
                key={p.title}
                {...p}
                side={index % 2 === 1 ? 'right' : 'left'}
              />
            ))}
          />
        ))}

        <AllCollection products={normalized} />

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

LuxuryPage.getLayout = function getLayout(page: ReactElement, data: any) {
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

export default LuxuryPage;
