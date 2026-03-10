import { useEffect } from "react";

interface UseOtpAutoFillProps {
    setOtp: (val: string) => void;
    handleVerify: () => void;
}

const useOtpAutoFill = ({ setOtp, handleVerify }: UseOtpAutoFillProps) => {
    useEffect(() => {
        const abortController = new AbortController();

        const handleOtpVerification = async () => {
            try {
                if ("OTPCredential" in window && navigator.credentials?.get) {
                    const otpCredential = await navigator.credentials.get({
                        otp: { transport: ["sms"] },
                        signal: abortController.signal,
                    } as any); // TS workaround

                    const code = (otpCredential as any)?.code;

                    if (code) {
                        setOtp(code);
                        handleVerify();
                    } else {
                        console.warn("No OTP received or invalid credential:", otpCredential);
                    }
                } else {
                    console.log("WebOTP not supported in this browser.");
                }
            } catch (error: any) {
                if (error.name === "AbortError") {
                    console.warn("OTP retrieval was cancelled (possibly due to timeout or navigation).");
                } else {
                    console.error("Error obtaining OTP credential:", error);
                }
            }
        };

        // Start listening immediately
        handleOtpVerification();

        // Optional: also trigger on first interaction
        const triggerOnInteraction = () => {
            window.removeEventListener("mousemove", triggerOnInteraction);
            window.removeEventListener("touchstart", triggerOnInteraction);
            handleOtpVerification();
        };

        window.addEventListener("mousemove", triggerOnInteraction, { once: true });
        window.addEventListener("touchstart", triggerOnInteraction, { once: true });

        return () => {
            abortController.abort(); // Cancel the pending OTP get() if component unmounts
            window.removeEventListener("mousemove", triggerOnInteraction);
            window.removeEventListener("touchstart", triggerOnInteraction);
        };
    }, [setOtp, handleVerify]);
};

export default useOtpAutoFill;