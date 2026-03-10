import { VideoIcon } from 'lucide-react';

const Livedemowidget = () => {
    return (
        <div className='fixed top-60 right-0 !z-50'>
            <button onClick={() => window.Popin?.('open')} className="w-[79px] h-[102px] bg-white rounded-md  shadow-xl flex flex-col items-center justify-start p-2 text-center border border-secondary200">
                <div className="md:w-8 md:h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    {/* Replace with any video icon/image */}
                    <VideoIcon className="text-white w-5 h-5 fill-white" />
                </div>
                <div className="mt-1 bg-successColor text-white tracking-wider text-xs px-2 py-0.5 rounded-full font-pangrammedium">
                    LIVE
                </div>
                <span className="ml-1 text-gray-700 text-center font-pangrammedium text-sm leading-4">
                    Product Demo
                </span>
            </button>
        </div>
    );
};

export default Livedemowidget;
