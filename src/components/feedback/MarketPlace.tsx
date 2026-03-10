import React, { useEffect, useState } from 'react';
import OtpStep from './market/OtpStep';
import WsStaticImage from '../common/WsStaticImage';
import { prepareLeadPost } from '@/utils/leadUtils';
import { isUserAlreadyPresent } from '@/store/features/commonSlice';
import z from 'zod';
import { phoneRegex } from '@/utils/commonValidations';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { userService } from '@/services/userService';
import { useRouter } from 'next/router';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import TelephoneInput from '../common/TelephoneInput';
import { ArrowLeft } from 'lucide-react';
import MarketForm from './market/MarketForm';
import ThankYouStep from './market/ThankYouStep';
import { useSearchParams } from 'next/navigation';
import AlreadyClaimedStep from './market/AlreadyClaimedStep';

export type Step = "mobile" | "otp" | "form" | "thank" | "AlreadyClaimed";

export const phoneSchema = z.string().refine((val) => phoneRegex.test(val), {
  message: 'Please enter a valid 10-digit mobile number',
});
export interface FormData {
  firstname: string;
  lastname: string;
  email: string;
  telephone: string;
  isGuest: number;
  pincode: string;
  city: string;
  pageSource: string;
  devicetype: string;
  leadId: string;
  customer_id: string;
  live_id: string;
  leadsourceId: number;
  notes: string;
  order_id: string;
  market_place: string;
  customer_notes: string;
}

// ✅ City → Pincode map
const cityPincodeMap: Record<string, string> = {
  'delhi-ncr': '110001',
  'bangalore': '560001',
  'mumbai': '400001',
  'pune': '411001',
  'hyderabad': '500001',
  'chennai': '600001',
  'jaipur': '302001',
};
export default function MarketPlace() {
  const [currentScreen, setCurrentScreen] = useState<Step>('mobile');
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState<FormData>({
    firstname: '',
    lastname: '',
    email: '',
    telephone: '',
    isGuest: 0,
    pincode: '',
    city: '',
    pageSource: '',
    devicetype: 'mobile',
    leadId: '',
    customer_id: '',
    live_id: '',
    leadsourceId: 107,
    notes: '',
    order_id: '',
    market_place: '',
    customer_notes: '',
  });

  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // ✅ Auto-populate city & pincode from URL param
  useEffect(() => {
    const cityParam = searchParams.get('city');
    if (cityParam && cityPincodeMap[cityParam]) {
      setFormData(prev => ({
        ...prev,
        city: cityParam,
        pincode: cityPincodeMap[cityParam],
      }));
    }
  }, [searchParams]);
  const newRegister = async (telephone: string, devicetype: string, notes?: any): Promise<any> => {
    try {
      const { post } = await prepareLeadPost({ telephone, devicetype, leadsourceId: 107, notes });
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/newRegister`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(post),
      });

      if (!response.ok) {
        const errorData = await response.json()
        return {
          code: errorData?.code || response.status,
          message: errorData?.error || response.statusText,
        };
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return {
        code: 500,
        message: error?.message || 'Something went wrong',
      };
    }
  };

  const checkPhone = async (phone: string): Promise<any> => {
    try {
      const response: any = await dispatch(isUserAlreadyPresent(phone));
      if (
        response?.payload?.code === 200 &&
        response?.payload?.data?.user &&
        Object.keys(response.payload.data.user).length > 0
      ) {
        return response.payload.data.user; // return user data
      }
      return null; // not found
    } catch (error) {
      console.error('Error in checkPhone:', error);
      return null;
    }
  };


  const handleContinue = async () => {
    setError('');
    setLoading(true);

    const validation = phoneSchema.safeParse(formData.telephone);
    if (!validation.success) {
      setError(validation.error.issues[0].message);
      return;
    }

    try {
      const existingUser = await checkPhone(formData.telephone);
      if (existingUser && existingUser.email) {
        setFormData((prev) => ({ ...prev, email: existingUser.email, firstname: existingUser.firstname, isGuest: 1, customer_id: existingUser?.customer_id }));
      } else {
        const newUser = await newRegister(formData.telephone, formData.devicetype);
        if (newUser?.code !== 200) {
          setError(newUser?.message || 'Registration failed. Please try again.');
          return;
        }
        const customerId = newUser?.data?.user?.customer_id;
        const leadId = newUser?.data?.lead;
        setFormData((prev) => ({ ...prev, customer_id: customerId || '', leadId: leadId || '', isGuest: 0 }));
      }

      const resp = await userService.loginWithOtp({
        telephone: Number(formData.telephone),
        type: 'sendotp',
      });

      if (resp.code === 200) {
        setCurrentScreen('otp');
      } else {
        setError(resp?.message || 'Error sending OTP. Please try again later.');
      }
    } catch (error: any) {
      setError(`Network error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = async () => {
    if (currentScreen === 'otp') {
      setCurrentScreen('mobile');
    } else if (currentScreen === 'form') {
      setCurrentScreen('mobile');
    } else {
      router.push(process.env.NEXT_PUBLIC_BASE_URL || '/');
    }
  };


  return (
    <div className='md:bg-lightgrayColor md:py-10'>
      <div className='bg-white max-w-96 mx-auto'>
        <div className='flex justify-start gap-2 pb-4 px-3 items-center shadow-lg w-full mx-0 py-4'>
          <ArrowLeft className='w-6 h-6 text-secondary700 md:-mb-2' />
          <div onClick={() => handleBack()} className="flex items-center gap-2">
            <WsStaticImage
              src="/images/footer/logo.svg"
              width={180}
              height={90}
              className="md:w-30 w-32 md:h-auto"
              alt="Logo Wooden Street Hotel Furniture"
            />
          </div>
        </div>
        {currentScreen === 'mobile' && (
          <WsStaticImage
            className='p-2'
            src={"/images/feedback/market-place.png"}
            alt="login offer image"
            quality={75}
            width={410}
            height={190}
            key="login_offer_image"                                  
          />)
        }
        <div className={`rounded-t-xl ${(currentScreen === 'thank' || currentScreen === 'AlreadyClaimed') ? '' : 'p-3'} `}>
          {currentScreen === 'mobile' && (
            <div className="">
              <div>
                <h2 className="text-lg md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
                  Share Feedback & Claim ₹300
                </h2>
                <p className="mt-1 text-sm text-secondary600 font-redhatRegular tracking-wide">
                  Tell us about your marketplace experience — it takes 30 seconds and earns you ₹300 in your Wooden Street wallet.
                </p>
                <p className="w-24 border-b pt-4 border-secondary400" />
              </div>
              <div className="flex px-2 pt-8 pb-2 leading-6 text-left text-secondarytext text-lg font-redhatMedium">
                Mobile Number
                <p className="text-xs text-left text-red-500">*</p>
              </div>
              <div className="px-2">
                <div className="mb-4">
                  <TelephoneInput
                    placeholder="Enter Mobile No."
                    value={formData.telephone}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, telephone: value }))
                    }
                  />
                </div>


                <span className="py-2 text-xs text-left text-gray-600 tracking-wide block font-pangramregular">
                  By continuing, I agree to the Wooden Street
                  {" "}
                  <button
                    onClick={() => {
                      router.push('/terms-of-use');
                    }}
                    className="text-primaryBg font-pangrammedium"
                  >
                    Terms of Use
                  </button>
                  {" & "}
                  <button
                    onClick={() => {
                      router.push('/security-and-privacy');
                    }}
                    className="text-primaryBg font-pangrammedium"
                  >
                    Privacy Policy
                  </button>
                </span>

                <ButtonComponent
                  buttonName={loading ? 'Please wait...' : 'SEND OTP'}
                  onClick={() => handleContinue()}
                  disabled={loading || !!error || formData.telephone.length !== 10}
                />
              </div>
            </div>
          )}
          {currentScreen === 'otp' && <OtpStep setCurrentScreen={setCurrentScreen} formData={formData} setFormData={setFormData} />}
          {currentScreen === 'form' && <MarketForm setCurrentScreen={setCurrentScreen} formData={formData} setFormData={setFormData} />}
          {currentScreen === 'thank' && <ThankYouStep />}
          {currentScreen === 'AlreadyClaimed' && <AlreadyClaimedStep />}

        </div>
      </div>
    </div>

  );
}
