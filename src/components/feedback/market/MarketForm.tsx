import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import NameInput from "@/components/common/NameInput";
import PincodeInput from "@/components/common/PincodeInput";
import ButtonComponent from "@/layout/components/auth/CommonAuthUi";
import MarketplaceSelect from "./MarketplaceSelect";
import { whatsappIconSvg } from "@/components/CommonSvg";
import { userService } from "@/services/userService";
import { getFirstNameAndLastName } from "@/utils/common";
import z from "zod";
import { prepareLeadPost } from "@/utils/leadUtils";

interface FieldErrors {
    firstname?: string;
    email?: string;
    pincode?: string;
    marketplace?: string;
    order_id?: string;
    error?: string;
}

interface MarketFormProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
    setCurrentScreen: any;
}

export default function MarketForm({
    formData,
    setFormData,
    setCurrentScreen,
}: MarketFormProps) {
    const [loading, setLoading] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [error, setError] = useState<string>("");
    const [shake, setShake] = useState(false);
    const [isPincodeValid, setIsPincodeValid] = useState(false);

    const formSchema = z.object({
        firstname: z
            .string()
            .min(2, "Name must be at least 2 characters")
            .regex(/^[a-zA-Z\s]+$/, "Name must contain only letters"),
        email: z
            .string()
            .min(1, "Email is required")
            .email("Please enter a valid email address"),
        pincode: z.string().regex(/^\d{6}$/, "Please enter a valid 6-digit pincode"),
        order_id: z
            .string()
            .min(1, "Order ID is required")
            .regex(/^[A-Za-z0-9\-]+$/, "Order ID can only contain letters, numbers, and hyphens"),
        marketplace: z.string().min(1, "Please select a marketplace"),
    });

    // Check if pincode and city are pre-filled from URL params
    React.useEffect(() => {
        if (formData.pincode && formData.city && formData.pincode.length === 6) {
            setIsPincodeValid(true);
        }
    }, [formData.pincode, formData.city]);
    const handleInputChange = (key: string, value: string | boolean) => {
        setFormData((prev: any) => ({ ...prev, [key]: value }));
        setFieldErrors((prev) => ({ ...prev, [key]: "" }));
        setError("");
    };

    const handlePincodeChange = (value: string, isValid: boolean, cityStateStr?: string) => {
        const [city, state] = cityStateStr?.split(",").map((s) => s.trim()) ?? ["", ""];

        // Update pincode validity state
        setIsPincodeValid(isValid && value.length === 6);

        setFormData((prev: any) => ({
            ...prev,
            pincode: value,
            city: isValid ? city : "",
            state: isValid ? state : "",
        }));

        // Clear error when user starts typing
        setError("");

        // Show error only if pincode is complete (6 digits) but invalid
        if (value.length === 6) {
            if (!isValid) {
                setFieldErrors((prev) => ({ ...prev, pincode: "Invalid pincode. Please check and try again." }));
            } else {
                setFieldErrors((prev) => ({ ...prev, pincode: "" }));
            }
        } else if (value.length === 0) {
            // Clear error if field is empty
            setFieldErrors((prev) => ({ ...prev, pincode: "" }));
        }
    };

    // Validate Order ID with marketplace
    const validateOrderWithMarketplace = async (orderId: string, marketplace: string, customer_id: string): Promise<boolean> => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/validateOrderWithMarketplace`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    transactionId: orderId,
                    source: marketplace,
                    customer_id: customer_id,
                }),
            });

            const data = await response.json();

            if (data?.code == 200 && data?.data?.isValid) {
                return true;
            } else {
                setFieldErrors((prev) => ({
                    ...prev,
                    order_id: data.message || "Order ID not found for selected marketplace"
                }));
                setError(data.message);
                if (data?.message == "Cashback has already been credited for this order.") {
                    setCurrentScreen('AlreadyClaimed');
                }
                return false;
            }
        } catch (error) {
            console.error('Order validation error:', error);
            setFieldErrors((prev) => ({
                ...prev,
                order_id: "Unable to validate order. Please try again."
            }));
            return false;
        }
    };

    const handleSubmit = async () => {
        // Clear previous errors
        setError("");
        setFieldErrors({});

        // Validate form schema
        const validation = formSchema.safeParse(formData);

        if (!validation.success) {
            setShake(true);
            setTimeout(() => setShake(false), 400);

            const firstError = validation.error.issues[0];
            const key = firstError.path[0] as keyof FieldErrors;

            setFieldErrors((prev) => ({ ...prev, [key]: firstError.message }));
            setError(firstError.message);
            return;
        }

        // Additional pincode validation
        if (!isPincodeValid || !formData.city) {
            setShake(true);
            setTimeout(() => setShake(false), 400);
            setFieldErrors((prev) => ({ ...prev, pincode: "Please enter a valid pincode" }));
            setError("Please enter a valid pincode");
            return;
        }

        setLoading(true);

        try {
            // Validate order ID with marketplace
            const isOrderValid = await validateOrderWithMarketplace(
                formData.order_id,
                formData.marketplace,
                formData.customer_id,
            );

            if (!isOrderValid) {
                setShake(true);
                setTimeout(() => setShake(false), 400);
                setLoading(false);
                return;
            }

            // Proceed with form submission
            const { firstname, lastname } = getFirstNameAndLastName(formData.firstname);
            const marketplace = formData.marketplace === "AMZ" ? "Amazon" :
                formData.marketplace === "FKT" ? "Flipkart" :
                    formData.marketplace;
            const whatsappPreference = formData.notifications ? "Yes" : "No";

            const createNotes = `Order ID: ${formData.order_id || "N/A"}
Marketplace: ${marketplace}
WhatsApp Updates: ${whatsappPreference}`;

            const { post } = await prepareLeadPost({
                ...formData,
                notes: createNotes,
                firstname,
                lastname
            });

            const res: any = await userService.updateCustomerLogin(post);

            if (res?.code === 200) {
                setCurrentScreen("thank");
            } else {
                setError(res?.error?.message || res?.message || "Something went wrong!!");
            }
        } catch (e: any) {
            console.error('Submission error:', e);
            setError(e.message || "Something went wrong!!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="pb-2 flex items-center gap-2 leading-6 text-left text-secondarytext text-lg font-pangramregular pt-5">
                <div>
                    <h2 className="text-lg md:text-3xl font-redhatMedium tracking-wide text-secondarytext">
                        You're Almost There!
                    </h2>
                    <p className="mt-1 text-font15 text-secondary600 font-redhatRegular tracking-wide">
                        Tell us about your experience and unlock your wallet cashback!
                    </p>
                    <p className="w-24 border-b pt-4 border-secondary400" />
                </div>
            </div>

            <div className="my-4">
                <div className='mb-5'>
                    <p className='font-redhatRegular text-secondarytext tracking-wide text-sm'>
                        Enter your Full Name <span className="text-red-500">*</span>
                    </p>
                    <NameInput
                        className={`rounded-md border ${fieldErrors.firstname ? 'border-red-500' : 'border-secondary400'}`}
                        value={formData.firstname}
                        onChange={(value) => {
                            handleInputChange('firstname', value);
                        }}
                        placeholder="Your full name"
                    />
                    {fieldErrors.firstname && (
                        <p className="text-xs text-red-500 mt-1">{fieldErrors.firstname}</p>
                    )}
                </div>

                <div className='mb-5'>
                    <p className='font-redhatRegular text-secondarytext tracking-wide text-sm mb-1'>
                        Enter your Email ID <span className="text-red-500">*</span>
                    </p>
                    <Input
                        type="email"
                        placeholder="Enter your Email ID"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={`rounded-md border ${fieldErrors.email ? 'border-red-500' : 'border-secondary400'}`}
                    />
                    {fieldErrors.email && (
                        <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>
                    )}
                </div>

                <div className='mb-5'>
                    <p className='font-redhatRegular text-secondarytext tracking-wide text-sm mb-1'>
                        Enter your Pincode <span className="text-red-500">*</span>
                    </p>
                    <PincodeInput
                        value={formData.pincode}
                        onChange={handlePincodeChange}
                        placeholder="Enter 6-digit pincode"
                        className={`rounded-md border ${fieldErrors.pincode ? 'border-red-500' : 'border-secondary400'}`}
                        name="Pin code"
                    />
                    {fieldErrors.pincode && (
                        <p className="text-xs text-red-500 mt-1">{fieldErrors.pincode}</p>
                    )}
                </div>

                <div className='mb-5'>
                    <MarketplaceSelect
                        value={formData.marketplace}
                        onChange={(value) => handleInputChange("marketplace", value)}
                        error={fieldErrors.marketplace}
                    />
                </div>

                <div className='mb-5'>
                    <p className='font-redhatRegular text-secondarytext tracking-wide text-sm mb-1'>
                        Enter your Order ID <span className="text-red-500">*</span>
                    </p>
                    <Input
                        type="text"
                        placeholder="Enter Order ID"
                        value={formData.order_id}
                        onChange={(e) => handleInputChange('order_id', e.target.value)}
                        className={`rounded-md border ${fieldErrors.order_id ? 'border-red-500' : 'border-secondary400'}`}
                    />
                    {fieldErrors.order_id && (
                        <p className="text-xs text-red-500 mt-1">{fieldErrors.order_id}</p>
                    )}
                </div>

                <p className='font-redhatMedium text-sm text-secondarytext tracking-wide mt-8'>
                    Would you like to receive future offers and updates?
                </p>
                <label className="flex items-center gap-1 text-sm text-secondary600 mt-2">
                    <input
                        type="checkbox"
                        checked={formData.notifications || false}
                        onChange={(e) => handleInputChange('notifications', e.target.checked)}
                        className="accent-secondary200 mr-1 w-4 h-4"
                    />
                    {whatsappIconSvg}
                    <span className="font-redhatRegular text-secondary600 tracking-wide">
                        Yes, I would like to receive notifications
                    </span>
                </label>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-xs text-red-600 font-redhatRegular">{error}</p>
                </div>
            )}

            <ButtonComponent
                buttonName={loading ? "Validating & Submitting..." : "Submit Feedback"}
                onClick={handleSubmit}
                className={`mt-6 w-full ${shake ? 'animate-shake' : ''}`}
                disabled={loading}
            />

        </div>
    );
}