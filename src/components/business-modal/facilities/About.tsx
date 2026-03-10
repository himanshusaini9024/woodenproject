import WsStaticImage from '@/components/common/WsStaticImage'
import React from 'react'

const ManufacturerData = [
  {
    img: "/images/hotel-furniture/manufacturer-7.svg",
    title: "High Quality",
    describe: "Durable Material"
  },
  {
    img: "/images/hotel-furniture/manufacturer-2.svg",
    title: "100+",
    describe: "Experience Stores Across India"
  },
  {
    img: "/images/hotel-furniture/manufacturer-3.svg",
    title: "1200+",
    describe: "Team Members Across India"
  },
  {
    img: "/images/hotel-furniture/manufacturer-4.svg",
    title: "10k+",
    describe: "Furniture & Furnishing Products"
  },
  {
    img: "/images/hotel-furniture/manufacturer-5.svg",
    title: "Customize",
    describe: "Furniture Design For Hotel"
  }

]

const AboutManufacture = () => {
  return (
    <div>
      <section className=' py-10 md:py-20'>
        <div className='container-fluid mx-auto'>
          <div className=''>
            <p className="font-pangrammedium text-secondarytext text-font18 md:text-font30 tracking-wide mb-5 md:mb-10 text-center block">
              15 Lakh Sq. Ft. <br>
              </br>Manufacturing Facility Across India
            </p>
          </div>
          <div className='flex justify-center flex-wrap md:flex-nowrap gap-2 md:gap-3 mx-auto -mr-[10px] md:mr-auto'>
            {ManufacturerData.map((data, index) => (
              <div key={index} className='text-center bg-white md:bg-lightgrayColor rounded-radius4 py-2 md:p-4 md:py-6 w-[31%] md:w-48 inline-table whitespace-normal md:mr-3 mr-0'>
                <WsStaticImage src={data.img} width={75} height={75} alt="" className='mx-auto mb-4 w-16 h-16 md:w-auto md:h-auto' />
                <p className='font-pangrammedium text-font15 md:text-font16 text-secondarytext tracking-wide mb-1 md:mb-2'>{data.title}</p>
                <p className="font-pangramregular text-font12 md:text-font13 text-secondary600 tracking-wide min-h-8 md:min-h-0 ">{data.describe}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutManufacture
