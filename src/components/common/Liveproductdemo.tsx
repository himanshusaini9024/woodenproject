import { VideoIcon } from 'lucide-react'

const Liveproductdemo = () => {
  return (
    <div>
      <div className="relative flex items-center bg-white shadow-md px-1.5 py-1 md:p-3 rounded-3xl md:rounded-md md:w-fit md:border-0 border border-primaryBg">
        {/* Circle with icon */}
        <div className="relative">
          <div className="w-8 h-8 md:w-12 md:h-12 bg-orange-500 rounded-full flex items-center justify-center ">
            {/* Replace with any video icon/image */}
            <VideoIcon className="text-white w-4 h-4 md:w-6 md:h-6 fill-white animate-pulse" />
          </div>
        </div>

        {/* Text */}
        <button onClick={() => window.Popin?.('open')} className=" flex md:flex-col justify-start items-center md:items-start !m-0">
          <span className='ml-1 md:ml-3 bg-successColor tracking-wider text-white text-xs md:text-font12 px-1 md:px-1.5  py-0 md:py-0.5 rounded inline-block font-pangrammedium'>LIVE</span>
          <p className="ml-1 md:ml-3 text-gray-700 font-pangrammedium text-sm md:text-font16 whitespace-nowrap !mb-0">
            Product Demo
          </p>
        </button>



      </div>
    </div>
  )
}

export default Liveproductdemo
