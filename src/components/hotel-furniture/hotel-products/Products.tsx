
import ProductUICard from './ProductUICard';

export const hotelproductsData = [
    {
        id: '1',
        href: 'poster-beds',
        src: '/images/hotel-furniture/bedroom-furniture.jpg',
        alt: 'Hotel Furniture Beds',
        title: 'Beds',
    },
    {
        id: '2',
        href: 'hotel-lobby-furniture',
        src: '/images/hotel-furniture/reception-furniture.jpg',
        alt: 'Hotel Reception Furniture Wooden Street',
        title: 'Reception & Lobby',
    },

    {
        id: '3',
        href: 'restaurant-furniture',
        src: '/images/hotel-furniture/restaurant-furniture.jpg',
        alt: 'Hotel Restaurant Furniture',
        title: 'Restaurant Furniture',
    },
    {
        id: '4',
        href: 'cafe-furniture',
        src: '/images/hotel-furniture/cafe-furniture.jpg',
        alt: 'Cafe Furniture',
        title: 'Café Furniture',
    },
    {
        id: '5',
        href: 'hotel-outdoor-furniture',
        src: '/images/hotel-furniture/outdoor-furniture.jpg',
        alt: 'Hotel Outdoor Furniture',
        title: 'Outdoor & Poolside',
    },
    {
        id: '6',
        href: 'hotel-dining-furniture',
        src: '/images/hotel-furniture/conference-banquet.jpg',
        alt: 'Hotel Project Furniture',
        title: 'Conference & Banquet',
    },
    {
        id: '7',
        href: '3-1-1-sofa-set',
        src: '/images/hotel-furniture/common-area.jpg',
        alt: 'Lamp Light hotel furniture',
        title: 'Lounge & Common Areas',
    },

    {
        id: '8',
        href: 'hotel-decor',
        src: '/images/hotel-furniture/decor-furniture.jpg',
        alt: 'Decor Furniture Hotel Restaurant',
        title: 'Decor & Accessories',
    },

    {
        id: '9',
        href: 'hotel-wardrobes',
        src: '/images/hotel-furniture/wardrobes.jpg',
        alt: 'Hotel Furniture Wardrobes',
        title: 'Wardrobes',
    },
    {
        id: '10',
        href: 'hotel-bedside-table',
        src: '/images/hotel-furniture/bedside-tables.jpg',
        alt: 'Bed Side Table Furniture',
        title: 'Bed Side Table',
    },
    {
        id: '11',
        href: 'lounge-chairs',
        src: '/images/hotel-furniture/lounge-chairs.jpg',
        alt: 'Lounge chair Furniture',
        title: 'Lounge Chairs',
    },
    {
        id: '12',
        href: 'console-tables',
        src: '/images/hotel-furniture/console-tables.jpg',
        alt: 'Hotel Console Table',
        title: 'Console Table',
    },
    {
        id: '13',
        href: 'hotel-tv-units',
        src: '/images/hotel-furniture/tv-units.jpg',
        alt: 'Hotel Tv Units Furniture',
        title: 'TV unit',
    },

    {
        id: '14',
        href: 'hotel-coffee-table',
        src: '/images/hotel-furniture/coffee-tables.jpg',
        alt: 'Hotel Coffee Table',
        title: 'Coffee table',
    },
    {
        id: '15',
        href: 'all-study-tables',
        src: '/images/hotel-furniture/study-unit.jpg',
        alt: 'Hotel Study tables',
        title: 'Study Tables',
    },

    {
        id: '16',
        href: 'lamps',
        src: '/images/hotel-furniture/lamp-light.jpg',
        alt: 'Light & Lamps by woodenstreet',
        title: 'Light & Lamps',
    }
]
const Products = () => {

    return (
        <div className='py-10 md:py-20 !pt-6' id="productsList">
            <div className='container-fluid mx-auto'>
                <div className='project-list flex justify-start flex-wrap gap-1 md:gap-1'>
                    {hotelproductsData.map((data) => (
                        <ProductUICard key={data.id} data={data} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Products
