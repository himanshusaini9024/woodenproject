import WsStaticImage from '@/components/common/WsStaticImage';
import { v4 as uuidv4 } from "uuid";

import {
  Sheet,
  SheetContent,
} from '@/components/ui/sheet';
import banners from "@/../public/data/loginBanners.json";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from '@/components/ui/dialog';
import { userService } from '@/services/userService';
import { AppDispatch, RootState } from '@/store';
import { isUserAlreadyPresent } from '@/store/features/commonSlice';
import { setLoginModalState } from '@/store/modal/loginNewModalSlice';
import { getCookie } from '@/utils/common';
import { prepareLeadPost } from '@/utils/leadUtils';
import { useMediaQuery } from '@react-hook/media-query';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LoginScreen, { phoneSchema } from './LoginScreen';
import OtpScreen from './OtpScreen';
import SignupScreen from './SignupScreen';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';

export type Screen = "login" | "otp" | "signup"

export interface FormData {
  firstname: string;
  lastname: string;
  email: string;
  telephone: string;
  password: string;
  isGuest: number;
  pincode: string;
  city: string;
  pageSource: string;
  devicetype: string;
  leadId: string;
  customer_id: string;
  live_id: string;
}
export default function LoginNew() {
  const dispatch = useDispatch<AppDispatch>();
  const showLoginModal = useSelector((state: RootState) => state.loginNewModal.showLoginModal);
  const showSocials = useSelector((state: RootState) => state.loginNewModal.showSocials);

  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedBanner, setSelectedBanner] = useState<any>(null);

  const isMobile = useMediaQuery('(max-width: 768px)');
  const pincode = getCookie('pincode');
  const city = getCookie('city');
  const device = getCookie('device');
  const signupData = useSelector(
    (state: RootState) => state?.loginModal?.signupData
  );

  const { leadsourceId, notes } = useSelector(
    (state: RootState) => state.loginNewModal
  );
  const pageSource = window.location.href
  const [formData, setFormData] = useState<FormData>({
    firstname: signupData.firstname || '',
    lastname: signupData.lastname || '',
    email: signupData.email || '',
    telephone: signupData.telephone || '',
    password: signupData.password || '',
    isGuest: 0,
    pincode: signupData.pincode || pincode || '',
    city: city || '',
    pageSource: pageSource || '',
    devicetype: device,
    leadId: '',
    customer_id: signupData.customer_id || '',
    live_id: '',
  });

  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const newRegister = async (telephone: string, devicetype: string): Promise<any> => {
    try {
      const { post } = await prepareLeadPost({ telephone, devicetype, leadsourceId, notes });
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
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackWebengageUser({
          id: formData.telephone,
          email: formData.email,
          firstname: formData.firstname,
          lastname: formData.lastname,
          phone: formData.telephone,
          Pincode: formData.pincode || '313001',
        });
        const phoneNumber =
          formData.telephone && `+91${formData.telephone.replace(/^\+91/, '')}`;
        trackEvent('Registration Success', {
          customer_id: phoneNumber,
          email: formData.email,
          phone: phoneNumber,
          source: formData.pageSource,
          method: 'Register',
          device: formData.devicetype,
        });
      }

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
        setFormData((prev) => ({ ...prev, email: existingUser.email, firstname: existingUser.firstname, isGuest: 1 }));
      } else {
        const newUser = await newRegister(formData.telephone, formData.devicetype);
        if (newUser?.code !== 200) {
          setError(newUser?.message || 'Registration failed. Please try again.');
          return;
        }
        const customerId = newUser?.data?.user?.customer_id;
        const leadId = newUser?.data?.lead;
        setFormData((prev) => ({ ...prev, customer_id: customerId || '', leadId: leadId || '', isGuest: 0 }));


        // --------------------------------------------------------
        // 🔥 UPDATE BANNER IMPRESSION WITH NEW LEAD ID
        // --------------------------------------------------------
        await userService.saveBannerImpression({
          banner_id: selectedBanner?.id,
          session_id: sessionStorage?.getItem("login_sid"),
          lead_id: leadId,  // <-- IMPORTANT
          device_type: formData.devicetype,
          page_source: window.location.href,
        });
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

  useEffect(() => {
    const impressionDone = localStorage.getItem("loginBannerImpressionDone");

    const handleBannerImpression = async () => {
      try {
        // -----------------------------
        // 1️⃣ SESSION ID
        // -----------------------------
        let sid = sessionStorage.getItem("login_sid");

        if (!sid) {
          sid = uuidv4();
          sessionStorage.setItem("login_sid", sid);
        }

        // -----------------------------
        // 2️⃣ SELECT RANDOM BANNER (FIRST TIME)
        // -----------------------------
        let savedBanner = sessionStorage.getItem("login_random_banner");

        if (!savedBanner) {
          const random = banners[Math.floor(Math.random() * banners.length)];
          savedBanner = JSON.stringify(random);
          sessionStorage.setItem("login_random_banner", savedBanner);
        }

        const bannerObj = JSON.parse(savedBanner);
        setSelectedBanner(bannerObj);

        // -----------------------------
        // 3️⃣ API CALL TO STORE IMPRESSION
        // -----------------------------
        if (!impressionDone) {

          await userService.saveBannerImpression({
            banner_id: bannerObj.id,
            session_id: sid,
            device_type: window.innerWidth < 768 ? "mobile" : "desktop",
            page_source: window.location.href
          });
          localStorage.setItem("loginBannerImpressionDone", "true");
        }
      } catch (error) {
        console.error("Error saving banner impression:", error);
      }
    };

    handleBannerImpression();
  }, []);


  if (isMobile) {
    return (
      <Sheet
        open={showLoginModal}
        onOpenChange={(open) => dispatch(setLoginModalState({ showLoginModal: open }))}
        modal={isMobile}
      >
        <SheetContent side="bottom" close={currentScreen != 'otp'} className="rounded-t-xl p-3">
          {currentScreen === 'login' && (
            <LoginScreen
              showSocials={showSocials}
              formData={formData}
              setFormData={setFormData}
              onContinue={handleContinue}
              error={error}
              loading={loading}
              selectedBanner={selectedBanner}
            />
          )}
          {currentScreen === 'otp' && <OtpScreen setCurrentScreen={setCurrentScreen} formData={formData} setFormData={setFormData} />}
          {currentScreen === 'signup' && <SignupScreen formData={formData} setFormData={setFormData} />}
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <Dialog open={showLoginModal} onOpenChange={(open) => dispatch(setLoginModalState({ showLoginModal: open }))}>
      <DialogContent className="border-0 p-0 min-w-[42rem] max-h-[28rem] flex gap-6 justify-center">
        {selectedBanner && (
          <WsStaticImage
            src={selectedBanner.desktop_image_url}
            width={330}
            height={415}
            alt={selectedBanner.title}
            className="rounded-l-md"
            quality={75}
          />
        )}

        <DialogHeader className="w-full py-6 pr-6" >
          <DialogDescription>
            {currentScreen === 'login' && (
              <LoginScreen
                showSocials={showSocials}
                formData={formData}
                setFormData={setFormData}
                onContinue={handleContinue}
                error={error}
                loading={loading}
              />
            )}
            {currentScreen === 'otp' && <OtpScreen setCurrentScreen={setCurrentScreen} formData={formData} setFormData={setFormData} />}
            {currentScreen === 'signup' && <SignupScreen formData={formData} setFormData={setFormData} />}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>)
}
