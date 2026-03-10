import WsImage from '@/components/common/WsImage';
import CustomLink from '@/components/CustomLink';
import Image from 'next/image';
import Link from 'next/link';

const stores = [
  { name: 'Bangalore', img: 'images/store/Bengaluru.svg', alt: 'Store Image', storeslink: '/furniture-store-bangalore' },
  { name: 'Mumbai', img: 'images/store/mumbai.svg', alt: 'Store Image', storeslink: '/furniture-store-mumbai' },
  { name: 'Hyderabad', img: 'images/store/Hyderabad.svg', alt: 'Store Image', storeslink: '/furniture-store-hyderabad' },
  { name: 'Chennai', img: 'images/store/chennai.svg', alt: 'Store Image', storeslink: '/furniture-store-chennai' },
  { name: 'Delhi', img: 'images/penguin/delhi.svg', alt: 'Store Image', storeslink: '/furniture-store-delhi' },
  { name: 'Pune', img: 'images/store/pune.svg', alt: 'Store Image', storeslink: '/furniture-store-pune' },
  { name: 'Kolkata', img: 'images/store/Kolkata.svg', alt: 'Store Image', storeslink: '/furniture-store-kolkata' },
  { name: 'Ahmedabad', img: 'images/store/Bengaluru.svg', alt: 'Store Image', storeslink: '/furniture-store-ahmedabad' },
];

const WsStore = () => {
  return (
    <div className={`!w-full pb-5 wsstore-wrpr`}>
      <div className="bg-primary100 rounded-radius6">
        <div className="mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Left Image */}
          <div className="w-3/5 flex-auto leftcard">
            <Image
              src="/images/category-new/store-image.jpg"
              alt="Dream Lux Bed"
              className="rounded-xl w-full"
              sizes="100vw"
              width={100}
              height={100}
            />
          </div>

          {/* Right Card */}
          <div className="w-2/5 flex-auto bg-white shadow-lg rounded-xl p-6 -ml-36 my-4 mr-5 rightcard">
            <p className="text-darkColor text-font28 font-pangrammedium tracking-wide text-center mb-1">
              <span className="text-primaryBg">100+ </span>Experience Stores
            </p>
            {/* <p className="text-secondarytext font-pangramregular text-center tracking-wide text-font13 mb-5 pb-4 relative">
              Get Extra <span className="text-primaryBg">UPTO 10% OFF</span> on
              Buying from Store
              <span className="border w-40 border-lightgrayColor absolute left-0 right-0 mx-auto bottom-0"></span>
            </p> */}
            <p className="text-secondarytext font-pangramregular text-center tracking-wide text-font14 mb-5 pb-4 relative">
              Visit Our Store & Get Extra <span className="text-primaryBg font-pangrammedium">Upto ₹25,000*</span> Instant Discount
              <span className="border w-40 border-lightgrayColor absolute left-0 right-0 mx-auto bottom-0"></span>
            </p>

            {/* Stores Grid */}
            <div className="grid grid-cols-4 gap-4">
              {stores.map((store, index) => (
                <CustomLink href={store.storeslink} key={index} className="text-center mx-auto">
                  <WsImage
                    src={store.img}
                    alt={store.name}
                    className="w-20"
                    sizes="100vw"
                    width={100}
                    height={100}
                  />
                  <span className="mt-2 text-font14 font-pangramregular text-secondarytext text-center block">
                    {store.name}
                  </span>
                </CustomLink>
              ))}
            </div>
            {/* View All Stores */}
            <Link
              prefetch={true}
              href={`${process.env.NEXT_PUBLIC_BASE_URL}/offline-furniture-store`}
              className=" text-primaryBg tracking-wide text-font15 font-pangrammedium border-primaryBg rounded-radius4 w-40 border px-3 py-3 mx-auto block text-center mt-5 hover:bg-primaryBg hover:text-white transition-all"
            >
              VIEW ALL STORES
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WsStore;
