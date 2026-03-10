import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { AppDispatch, RootState } from '@/store';
import { InteriorDesignsForm } from '@/store/features/crmSlice';
import { closeConsultationModal, setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { getCookie } from '@/utils/common';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { z } from 'zod';
import NameInput from '../common/NameInput';
import PincodeInput from '../common/PincodeInput';
import TelephoneInput from '../common/TelephoneInput';
import { whatsappIconSvg } from '../CommonSvg';
import LottieAlert from '../LottieAlert';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
import { usePopupData } from '@/hooks/usePopupData';

const getSourceIdByCategory = (cat: string | null) => {
    if (!cat) return 80;
    switch (cat) {
        case "kitchen":
            return 80;
        case "wardrobe":
            return 86;
        case "home":
            return 80;
        default:
            return 80;
    }
};


const formSchema = z.object({
  firstname: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name is required'),
  telephone: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      'Enter valid 10 digit mobile number starting with 6-9'
    ),
  pincode: z.string().regex(/^\d{6}$/, 'Enter valid 6 digit pincode'),
});
export default function ConsultationInfoModalContainer() {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen, sourceId, notes, title } = useSelector(
    (state: RootState) => state.consultationModal
  );
  const [pincodeValid, setPincodeValid] = useState(true);

  const [formData, setFormData] = useState({
    firstname: '',
    telephone: '',
    pincode: '',
    city: '',
    state: '',
    notes: '',
    sourceId: '',
    whatsapp: false,
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const device = getCookie('device');

  const popupData = usePopupData();


  // -----------------------------
  // 🔥 Auto-open Popup Only Once Per Category
  // -----------------------------
  useEffect(() => {
    if (!popupData || !popupData.category) return;

    const category = popupData.category;
    const storageKey = `popup_shown_${category}`;

    // ❌ Already shown → do NOT open again
    if (typeof window !== "undefined" && localStorage.getItem(storageKey)) {
      return;
    }

    const timer = setTimeout(() => {
      const autoSourceId = getSourceIdByCategory(category);

      dispatch(
        setConsultationModalState({
          sourceId: autoSourceId,
          notes: `Auto popup after page load ${storageKey}`,
        })
      );

      // 🔥 Mark as shown so it never opens again for this category
      localStorage.setItem(storageKey, "true");
    }, 5000);

    return () => clearTimeout(timer);
  }, [popupData]);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setFormData(() => ({
        firstname: '',
        telephone: '',
        pincode: '',
        city: '',
        state: '',
        whatsapp: false,
        sourceId: sourceId?.toString() || '',
        notes: notes || '',
      }));
    }
  }, [isOpen, sourceId, notes]);

  const handleClose = () => {
    setError('');
    dispatch(closeConsultationModal());
  };

  const handleSubmit = async () => {
    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      const errors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        const key = issue.path[0] as string;
        errors[key] = issue.message;
      });
      setError(errors[Object.keys(errors)[0]] || 'Invalid input');
      return;
    }
    if (!pincodeValid) {
      return;
    }
    setLoading(true);
    try {
      // Example: send to lead API
      await dispatch(InteriorDesignsForm(formData));
      setPincodeValid(true);

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message);
      console.error('Lead API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (key: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const isFormValid = () => {
    const result = formSchema.safeParse(formData);
    return result.success;
  };

  const handlePincodeChange = (
    value: string,
    isValid: boolean,
    cityStateStr?: string
  ) => {
    const [city, state] = cityStateStr?.split(',').map((s) => s.trim()) ?? [
      '',
      '',
    ];
    setPincodeValid(isValid);
    setFormData((prev) => ({
      ...prev,
      pincode: value,
      city: isValid ? city : '',
      state: isValid ? state : '',
    }));
  };

  const thankyou = (
    <div className="relative bg-white rounded-2xl w-full p-6">
      <div className="flex justify-center -mt-12 mb-4">
        <Image
          src="/images/interior-new/designer.png"
          width={100}
          height={100}
          alt="Designer"
          className="w-auto h-auto max-w-36 -mt-10"
        />
      </div>

      <div className="flex flex-col justify-center items-center text-center py-5 md:py-0 w-full">
        <LottieAlert src="/lottiefiles/tick.json" className="w-16 h-16 mb-4" />
        <p className="text-2xl font-pangrammedium text-secondarytext mb-2">
          Thank you!
        </p>
        <p className="text-font14 text-secondary600 font-pangramregular">
          Our design expert will connect with you shortly to help create your
          dream space.
        </p>
        {/* <CustomLink
          href={'/design-ideas'}
          className="text-base text-white bg-primaryBg font-pangrammedium px-6 py-2 rounded-full tracking-wide mt-4 hover:bg-primary700"
        >
          Explore Design
        </CustomLink>
        <p className="font-pangrammedium text-secondarytext mt-8">No Thanks</p>
        <CustomLink
          href={'/offline-furniture-store'}
          target="_blank"
          className="text-primaryBg font-pangramregular underline text-sm tracking-wide mt-1"
        >
          I Want to visit design center
        </CustomLink> */}
      </div>
      <div className="mt-4 md:mt-6 space-y-4"></div>
    </div>
  );
  const content = (
    <div className="relative md:bg-white rounded-2xl w-full p-0 md:p-6">
      <div className="flex justify-center -mt-6 md:-mt-12 mb-4">
        <Image
          src="/images/interior-new/designer.png"
          width={100}
          height={100}
          alt="Designer"
          className="w-auto h-auto max-w-36 -mt-10"
        />
      </div>

      <h2 className="text-center text-2xl font-redhatMedium text-secondarytext">
        {title || 'Talk to a Designer'}
      </h2>
      <p className="text-center text-secondary600 font-redhatRegular text-sm mt-1">
        Get free consultation with our experts.
      </p>

      <div className="mt-4 md:mt-6 space-y-4">
        <NameInput
          value={formData.firstname}
          onChange={(value) => {
            setFormData((prev) => ({ ...prev, firstname: value }));
          }}
        />

        <TelephoneInput
          value={formData.telephone}
          onChange={(value) =>
            setFormData((prev) => ({ ...prev, telephone: value }))
          }
        />

        <PincodeInput
          value={formData.pincode}
          onChange={handlePincodeChange}
          placeholder="Pin code"
          name="Pin code"
        />

        <label className="flex items-center gap-1 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={formData.whatsapp}
            onChange={(e) => handleInputChange('whatsapp', e.target.checked)}
            className="accent-green-600 mr-1"
          />
          {whatsappIconSvg}
          <span className="font-redhatRegular text-secondary600 tracking-wide">
            Send me updates on Whatsapp
          </span>
        </label>
        {error && (
          <p className="text-xs text-left text-red-500 mt-0">{error}</p>
        )}
        <ButtonComponent
          buttonName={
            loading ? (
              'Booking your consultation...'
            ) : (
              <>
                Book a{' '}
                <span className={isFormValid() ? 'text-[#FBEA52]' : ''}>
                  FREE
                </span>{' '}
                Consultation
              </>
            )
          }
          onClick={handleSubmit}
          disabled={loading}
        />
      </div>
    </div>
  );

  const content1 = (
    <div className="relative md:bg-white rounded-2xl w-full p-0 md:p-6">
      <div className='flex justify-center flex-col-reverse md:flex-row gap-2 md:gap-5'>
        <div className='z-10 w-[96%] bg-white p-3 mx-auto md:p-0 md:w-1/2 -mt-12 md:mt-0 rounded-lg'>
          {popupData?.banner && <WsHttpsImage
            src={popupData?.banner}
            alt="Banner city image"
            width={100}
            height={100}
            className='w-72 md:w-full h-auto mx-auto object-cover mb-4'
          />}
          <div className='flex justify-between md:block relative bg-white'>
            <div className=' block md:hidden text-center'>
              <p className='text-darkColor font-pangrammedium tracking-wider text-2xl text-center uppercase'>Unlock</p>
              <span className='text-primaryBg text-center font-redhatMedium tracking-wide'>your offer & Get</span>
            </div>
            <p className='border border-secondary200 h-12 absolute right-[57%] top-0 inline-block md:hidden'></p>
            <p className='hidden md:block text-darkColor font-pangrammedium tracking-wide text-lg md:text-xl text-left'>Unlock your offer & Get</p>
            <div>
              <p className='flex items-center justify-start'>
                <span className='text-secondary600 uppercase -rotate-90 block font-pangramregular text-font15 md:text-lg -ml-3'>FLAT</span>
                <strong className='text-primaryBg font-pangrammedium text-3xl md:text-5xl'>25% OFF</strong>
              </p>
              <p className='text-secondarytext font-pangramregular text-xs md:text-font15 tracking-wide text-left'>{popupData?.title}</p>
            </div>
            <p className='border border-secondary200 w-32 my-5 hidden md:block'></p>
          </div>
          <div className="mt-4 md:mt-6 space-y-4">
            <NameInput
              className='border-secondary300 bg-lightgrayColor'
              value={formData.firstname}
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, firstname: value }));
              }}
            />

            <TelephoneInput
              className='border-secondary300 bg-lightgrayColor'
              value={formData.telephone}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, telephone: value }))
              }
            />

            <PincodeInput
              className='border-secondary300 bg-lightgrayColor'
              value={formData.pincode}
              onChange={handlePincodeChange}
              placeholder="Pin code"
              name="Pin code"
            />

          </div>

          {error && (
            <p className="text-xs text-left text-red-500 mt-0">{error}</p>
          )}
          <ButtonComponent
            className='rounded-full text-sm md:text-font15 font-redhatMedium tracking-wide text-white py-2 md:py-3 mt-2 md:mt-3'
            buttonName={loading ? 'Claiming...' : 'Claim Now!'}
            onClick={handleSubmit}
            disabled={loading}
          />
          <p className='text-secondarytext font-pangramregular mt-2 text-right w-full text-xs tracking-wide block md:hidden'>T&C Apply*</p>
          <p className='hidden md:block text-secondarytext font-pangramregular mt-2 md:mt-4 text-center w-full text-xs md:text-font15 tracking-wide'>Limited-Time Offer!</p>
        </div>
        <figure className='block w-full md:w-1/2 relative'>
          <WsHttpsImage
            src={popupData?.rightImgM}
            alt="Modal Image"
            width={100}
            height={100}
            loading='lazy'
            className="block md:hidden w-full h-auto mx-auto" />
          <WsHttpsImage
            src={popupData?.rightImg}
            alt="Modal Image"
            width={100}
            height={100}
            loading='lazy'
            className="hidden md:block w-80 h-auto mx-auto" />
          <figcaption className='hidden md:block text-white text-xs font-pangramregular tracking-wide absolute right-4 bottom-2'>T&C Apply*</figcaption>
        </figure>
      </div>
    </div>
  );

  const finalContent = popupData ? content1 : content;
  const modalContent = submitted ? thankyou : finalContent;

  if (device === 'mobile') {
    return (
      <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <SheetContent side="bottom" className="rounded-t-xl p-3">
          {modalContent}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="w-full max-w-2xl p-3 md:p-6 md:mx-auto text-center">
        {modalContent}
      </DialogContent>
    </Dialog>
  );
}
