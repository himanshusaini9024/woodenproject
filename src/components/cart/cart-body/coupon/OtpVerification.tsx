'use client';

import React, { useState, useEffect } from 'react';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be exactly 6 digits'),
});

interface OtpVerificationProps {
  userEmail?: string;
  allowDomain?: string[];
  onSuccess?: () => void;
}

const OtpVerification: React.FC<OtpVerificationProps> = ({
  onSuccess,
  allowDomain,
  userEmail,
}) => {
  const [otp, setOtp] = useState('');
  const [validOtp, setValidOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (otp.length === 6) {
      handleVerify();
    }
  }, [otp]);

  // Send OTP on mount
  useEffect(() => {
    sendOtp();
  }, []);

  const sendOtp = async () => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/otpOnCoupon`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: userEmail }),
        }
      );

      const data = await res.json();
      const encodedOtp = data?.encodedOtp;

      if (!encodedOtp) {
        setError('Failed to receive OTP.');
        return;
      }

      setValidOtp(encodedOtp);
    } catch (err) {
      console.error('Error sending OTP:', err);
      setError('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError('');
    setSuccess(false);

    const result = otpSchema.safeParse({ otp });
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    try {
      const decodedOtp = atob(validOtp) - 512;

      if (parseInt(otp) == decodedOtp) {
        setSuccess(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        onSuccess?.();
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (err) {
      console.error('OTP decode error:', err);
      setError('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-white p-4 rounded-2xl shadow-lg space-y-6 md:mt-5 border border-secondary200">
      <div>
        <h2 className="text-xl font-medium text-secondarytext font-pangrammedium">
          Please enter OTP
        </h2>
        <p className="text-gray-600 mt-1 text-sm font-pangramregular tracking-wide">
          This is a special coupon. We request verification. We have sent an OTP
          to your email <br />
          <span className="font-medium">{`****@${allowDomain[0]}.com`}</span>
        </p>
      </div>

      <Input
        value={otp}
        onChange={(e) => {
          if (/^\d{0,6}$/.test(e.target.value)) setOtp(e.target.value);
        }}
        maxLength={6}
        placeholder="Enter 6-digit OTP"
        className={cn(
          'text-center tracking-widest text-lg',
          error && 'border-red-500'
        )}
        disabled={loading || success}
      />

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      {success && (
        <p className="text-green-600 text-sm text-center">OTP Verified!</p>
      )}
      {/* 
            <Button
                onClick={handleVerify}
                disabled={loading || otp.length !== 6}
                className="w-full"
            >
                {loading ? 'Verifying...' : 'Verify OTP'}
            </Button> */}
    </div>
  );
};

export default OtpVerification;
