import { Swiper, SwiperSlide } from 'swiper/react';
import { useMediaQuery } from '@react-hook/media-query';
import { Navigation } from 'swiper/modules';
import Link from 'next/link';
import Image from 'next/image';

const bySize = {
  title: 'Explore Bedroom Cupboard Sizes that Fit Your Storage Needs',
  subtitle: 'Explore wardrobes that fit your space perfectly and look stunning.',
  bgColor: '#ffffff',
  items: [
    {
      id: 1,
      title: '1 Door Wardrobes',
      alts: 'Single Door Wardrobe',
      label: 'Starting From ₹24,254',
      url: '/single-door-wardrobe',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/adolph-sinlge-door-wardrobe/revised/honey/updated/new-logo/1-750x650.jpg',
    },
    {
      id: 2,
      title: '2 Door Wardrobe',
      alts: '2 Door Wardrobe',
      label: 'Starting From ₹8,499',
      url: '/2-door-wardrobe',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/cambrey-2-door-multi-utility-wardrobe/honey/updated/new-logo/1-750x650.jpg',
    },
    {
      id: 3,
      title: '3 Door Wardrobe',
      alts: '3 Door Wardrobe',
      label: 'Starting From ₹13,789',
      url: '/3-door-wardrobe',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/adolph-2-1-wardrobe/re-revised/honey/updated/new-logo/new-logo/1-750x650.jpg',
    },
    {
      id: 4,
      title: '4 Door Wardrobe',
      alts: '4 Door Wardrobe',
      label: 'Starting From ₹16,599',
      url: '/4-door-wardrobe',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobes-mdf/zyra-4-door-wardrobe-without-mirror-gothic-grey-classic-oak-finish/new-logo/1-750x650.jpg',
    },
  ],
};
const byMaterial = {
  title: 'Discover Wardrobes based on Materials',
  subtitle: 'Pick from wooden, mirrored, or modern finishes for your style.',
  bgColor: '#F3F3F8',
  items: [
    {
      id: 1,
      title: 'Solid Wood Wardrobes',
      label: 'Upto 45% Off',
      alts: 'Solid Wood Wardrobes',
      url: '/solid-wood-wardrobes',
      img: 'https://images.woodenstreet.de/image/cache/data/Rida+wardrobe/1-750x650.jpg',
    },
    {
      id: 2,
      title: 'Modular Wardrobes',
      label: 'Upto 40% Off',
      alts: 'Modular Wardrobes',
      url: '/modular-wardrobes',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobes-mdf/valor-4-door-wardrobe-with-mirror/revised/frosty-white-drawer-exotic-teak/updated/new-logo/11-750x650.jpg',
    },
    {
      id: 3,
      title: 'Plywood Wardrobes',
      label: 'Upto 55% Off',
      alts: 'Plywood Wardrobes',
      url: '/plywood-wardrobes',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobes-mdf/kayden-3-door-multi-utility-wardrobe-columbian-walnut-finish/new-logo/1-750x650.jpg',
    },
  ],
};
const byRange = {
  title: 'Shop Wardrobes in Every Price Range for an Affordable Solution',
  subtitle: 'Discover quality wardrobes for every budget without any compromise.',
  bgColor: '#ffffff',
  items: [
    {
      id: 1,
      title: 'Wardrobes under ₹15,000',
      alts: 'Wardrobe under ₹15000',
      label: 'Upto 40% Off',
      url: '/wardrobes-under-15000',
      img: 'https://images.woodenstreet.de/image/cache/data/Saanvi+Wardrobe/17-750x650.jpg',
    },
    {
      id: 2,
      title: 'Wardrobes under ₹20,000',
      alts: 'Wardrobe under ₹20,000',
      label: 'Upto 35% Off',
      url: '/wardrobes-under-20000',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobes-mdf/kestrel-3-door-dresser-wardrobe/columbian-walnut-white/new-logo/1-750x650.jpg',
    },
    {
      id: 3,
      title: 'Wardrobes under ₹30,000',
      alts: 'Wardrobe under ₹30,000',
      label: 'Upto 45% Off',
      url: '/wardrobes-under-30000',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/cambrey-double-door-wardrobe-with-mirror/revised/honey/updated/new-logo/1-750x650.jpg',
    },
    {
      id: 4,
      title: 'Premium Wardrobes ₹40,000',
      alts: 'Premium Wardrobe ₹40,000',
      label: 'Upto 40% Off',
      url: '/3-door-wardrobe-under-40000',
      img: 'https://images.woodenstreet.de/image/cache/data/Riwayat+Wardrobe/Teak+Finish/66-750x650.jpg',
    },
  ],
};
const byRooms = {
  title: "Different Wardrobe designs for every Room",
  subtitle: 'Stylish wardrobes designed for every room and storage need.',
  bgColor: '#F3F3F8',
  items: [
    {
      id: 1,
      title: 'Bedroom Wardrobes',
      label: 'Upto 55% Off',
      alts: 'Bedroom Wardrobes',
      url: '/wardrobes',
      img: 'https://images.woodenstreet.de/image/cache/data/Riwayat+Wardrobe/Teak+Finish/67-750x650.jpg',
    },
    {
      id: 2,
      title: 'Kitchen Wardrobes',
      label: 'Upto 40% Off',
      alts: 'Kitchen Wardrobes',
      url: '/kitchen-wardrobe-design',
      img: 'https://images.woodenstreet.de/image/cache/data/kitchen-cabinet/monarch-kitchen-cabinet-revised/revised/honey-finish/updated/updated/new-logo/1-750x650.jpg',
    },
    {
      id: 3,
      title: 'Kids Room Wardrobes',
      label: 'Upto 35% Off',
      alts: 'Kids Room Wardrobes',
      url: '/kids-wardrobes',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/shofie-kids-storage-exotic-teak-finish-cardinal-red/updated/1-750x650.jpg',
    },
    {
      id: 4,
      title: 'Study Room Wardrobes',
      label: 'Upto 40% Off',
      alts: 'Study Room Wardrobes',
      url: '/wardrobe-with-study-table',
      img: 'https://images.woodenstreet.de/image/cache/data/study-tables-mdf/stanis-study-table/updated/exotic-teak/updated/new/new-logo/1-750x650.jpg',
    },
    {
      id: 5,
      title: 'Pooja Room Cupboards',
      label: 'Upto 55% Off',
      alts: 'Pooja Room Cupboards',
      url: '/pooja-cupboard-designs',
      img: 'https://images.woodenstreet.de/image/cache/data/Vidyut-Temple/White-Finish/New-3D/10-750x650.jpg',
    },
    {
      id: 6,
      title: 'Compact Wardrobes for Small Rooms',
      label: 'Upto 55% Off',
      alts: 'Compact Wardrobes for Small Rooms',
      url: '/small-size-wardrobe',
      img: 'https://images.woodenstreet.de/image/cache/data/wardrobe/montana-single-door-wardrobe-revised/revised/honey/updated/new-logo/1-750x650.jpg',
    },
  ],
};

const finalData = [bySize, byMaterial, byRange, byRooms];
export default function CategoryType() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return finalData.map((by, index) => (
    <div style={{ backgroundColor: by.bgColor }} key={index}>
      <div className="container-fluid ">
        <div key={index} className="py-5 md:py-14 categorynewSwiper">
          <h2 className="text-center font-redhatMedium text-secondarytext tracking-wide text-lg md:text-2xl mb-1">
            {by?.title}
          </h2>
          <p className='text-center font-pangramregular tracking-wide text-secondary600'>{by?.subtitle}</p>
          <div className="mt-8">
            <Swiper
              slidesPerView={1.5}
              spaceBetween={10}
              navigation={!isMobile}
              modules={[Navigation]}
              breakpoints={{
                998: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                  allowTouchMove: false,
                },
                1240: {
                  slidesPerView: 4,
                  spaceBetween: 12,
                  allowTouchMove: false,
                },
              }}
            >
              {by?.items?.map((item: any) => (
                <SwiperSlide key={item.id}>
                  <Link
                    href={item.url}
                    className="transition-all duration-300 group rounded-sm"
                  >
                    <figure className="overflow-hidden rounded-sm">
                      <Image
                        src={item.img}
                        alt={item.alts}
                        width={700}
                        height={600}
                        className="w-full h-full object-cover rounded-sm scale-100 group-hover:scale-105 transition-all duration-300"
                      />
                    </figure>
                    <div className="text-center bg-white py-4 px-2 rounded-bl-lg rounded-br-lg">
                      <p className="text-sm md:text-base font-redhatMedium text-secondarytext tracking-wide">
                        {item.title}
                      </p>
                      <p className="text-sm font-redhatRegular tracking-wide text-secondary600">
                        {item.label}
                      </p>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  ));
}
