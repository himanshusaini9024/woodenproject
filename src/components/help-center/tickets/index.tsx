import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { getOrder } from '@/store/features/orderSlice';
import { getCustomerHelp } from '@/store/features/commonSlice';
import WsStaticImage from '@/components/common/WsStaticImage';

const Left = dynamic(() => import('./left'));
const Right = dynamic(() => import('./right'));
const CreateTicket = dynamic(() => import('./createTicket'));

interface Props {
  isMobile: boolean;
}

const Tickets: React.FC<Props> = ({ isMobile }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [faq, setFaq] = useState<any[]>([]);
  const [faqSearch, setFaqSearch] = useState('1');
  const [isLoading, setIsLoading] = useState(true);
  const [orders, setOrderList] = useState<any[]>([]);

  useEffect(() => {
    fetchHelp();
    getOrderList();
  }, []);

  const handleFaq = (txt: string) => setFaqSearch(txt);

  const getOrderList = async () => {
    try {
      const response: any = await dispatch(getOrder());
      if (response?.payload?.code === 200) {
        setOrderList(response?.payload?.data?.details);
      }
    } catch (error) {
      console.error('getOrderList ~ error:', error);
    }
    setIsLoading(false);
  };

  const fetchHelp = async () => {
    const response: any = await dispatch(getCustomerHelp());
    if (response?.payload?.code === 200) {
      const faqList = response?.payload?.data?.data;
      if (faqList?.length > 0) setFaq(faqList);
    }
  };

  const returnBack = () => router.back();

  return (
    <div className="w-full min-h-screen md:bg-gray-50 flex flex-col">
      {!isMobile && (
        <div className="flex items-center px-6 py-4 border-b bg-white shadow-sm">
          <button
            onClick={returnBack}
            className="flex items-center space-x-2 hover:text-blue-600 transition"
          >
            <WsStaticImage
              src="/images/account/back.svg"
              alt="Back"
              width={25}
              height={25}
            />
            <span className="text-gray-800 text-lg font-semibold">
              Help Center
            </span>
          </button>
        </div>
      )}

      {isLoading ? (

        <div className='Wsloader'>
          <div className='loader'></div>
        </div>

      ) : (
        <>
          <div className="flex flex-1 w-full overflow-hidden mt-3">
            {!isMobile && (
              <div className="w-1/4 bg-white border-r overflow-y-auto p-4">
                <Left faq={faq} faqSearch={faqSearch} />
              </div>
            )}

            <div className=" bg-white flex-1 md:p-8 overflow-y-auto">
              {orders?.length > 0 ? (
                <div className="w-full mx-auto">
                  <CreateTicket
                    faq={faq}
                    handleFaq={handleFaq}
                    orders={orders}
                  />
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center w-full h-[70vh]">
                  <Right />
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Tickets;
