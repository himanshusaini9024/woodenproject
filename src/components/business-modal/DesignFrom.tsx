'use client';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { AppDispatch } from '@/store';
import { InteriorDesignsForm } from '@/store/features/crmSlice';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import z from 'zod';
import NameInput from '../common/NameInput';
import PincodeInput from '../common/PincodeInput';
import TelephoneInput from '../common/TelephoneInput';
// import CustomLink from '../CustomLink';
import LottieAlert from '../LottieAlert';
import { whatsappIconSvg } from '../CommonSvg';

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
  pincode: z.string().regex(/^\d{6}$/, 'Enter valid pincode'),
});

export default function DesignFrom({ sourceId, notes }: any) {
  const dispatch = useDispatch<AppDispatch>();
  const [pincodeValid, setPincodeValid] = useState(true);

  const [formData, setFormData] = useState({
    firstname: '',
    telephone: '',
    pincode: '',
    city: '',
    state: '',
    notes: notes,
    sourceId: sourceId,
    whatsapp: false,
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

      setSubmitted(true);
      setFormData({
        firstname: '',
        telephone: '',
        pincode: '',
        city: '',
        state: '',
        notes: notes,
        sourceId: sourceId,
        whatsapp: false,
      });
      setError('');
      setPincodeValid(true);
    } catch (err: any) {
      setError(err.message);
      console.error('Lead API error:', err);
    } finally {
      setLoading(false);
    }
  };

  // const isFormValid = () => {
  //   const result = formSchema.safeParse(formData);
  //   return result.success;
  // };

  const handleInputChange = (key: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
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

  useEffect(() => {
    setFormData({
      firstname: '',
      telephone: '',
      pincode: '',
      city: '',
      state: '',
      notes: notes,
      sourceId: sourceId,
      whatsapp: false,
    });
    setError('');
    setSubmitted(false);
  }, [notes, sourceId]);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
      }, 3000); // 3 seconds

      return () => clearTimeout(timer); // cleanup if component unmounts
    }
  }, [submitted]);

  if (submitted) {
    return (
      <div className="mt-4 space-y-5 hidden md:block">
        <div className="flex flex-col justify-center items-center text-center py-5 md:py-0 w-full">
          <LottieAlert
            src="/lottiefiles/tick.json"
            className="w-16 h-16 mb-4"
          />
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
          </CustomLink> */}
          {/* <p className="font-pangrammedium text-secondarytext mt-8">
            No Thanks
          </p>
          <CustomLink
            href={'/offline-furniture-store'}
            target="_blank"
            className="text-primaryBg font-pangramregular underline text-sm tracking-wide "
          >
            I Want to visit design center
          </CustomLink> */}
        </div>
        <div className="mt-6 space-y-4"></div>
      </div>
    );
  }

  return (
    <form className="mt-4 space-y-5 hidden md:block">
      <NameInput
        className="rounded-md border border-secondary400"
        value={formData.firstname}
        onChange={(value) => {
          setFormData((prev) => ({ ...prev, firstname: value }));
        }}
      />
      <TelephoneInput
        className="rounded-md border border-secondary400"
        value={formData.telephone}
        onChange={(value) =>
          setFormData((prev) => ({ ...prev, telephone: value }))
        }
      />
      <PincodeInput
        value={formData.pincode}
        onChange={handlePincodeChange}
        placeholder="Pin code"
        className="rounded-md border border-secondary400"
        name="Pin code"
      />
      {error && (
        <p className="text-xs text-left text-red-500 !mt-0 ">{error}</p>
      )}
      <label className="flex items-center gap-1 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={formData.whatsapp}
          onChange={(e) => handleInputChange('whatsapp', e.target.checked)}
          className="accent-secondary200 mr-1 w-4 h-4"
        />
        {whatsappIconSvg}
        <span className="font-redhatRegular text-secondary600 tracking-wide">
          Send me updates on Whatsapp
        </span>
      </label>
      <ButtonComponent
        buttonName={
          loading ? (
            'Booking your consultation...'
          ) : (
            <>
              Book a <span className={'text-[#FBEA52]'}>FREE</span> Consultation
            </>
          )
        }
        onClick={() => {
          handleSubmit();
        }}
        // Only disable the button when there is a validation error
        disabled={loading}
      />
    </form>
  );
}
