"use client"

import { Input } from "@/components/ui/input"
import { SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import type { FormData } from "@/layout/components/auth/LoginNew"
import { userService } from "@/services/userService"
import type { AppDispatch } from "@/store"
import { fetchStateAndCity } from "@/store/features/commonSlice"
import { setSignUpData } from "@/store/features/loginSlice"
import { setStorePincode } from "@/store/features/storeLocationSlice"
import { setLoginModalState } from "@/store/modal/loginNewModalSlice"
import { getCookie, setCookie } from "cookies-next"
import { type Dispatch, type SetStateAction, useCallback, useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { z } from "zod"
import ButtonComponent from "./CommonAuthUi"
import { showCustomSuccessToast } from "@/utils/toastUtils"
import { trackEvent, trackWebengageUser } from "@/utils/webEngage"

interface SignupScreenProps {
  formData: FormData
  setFormData: Dispatch<SetStateAction<FormData>>
}

interface FieldErrors {
  firstname: string
  email: string
  pincode: string
  error: string
}

const signupSchema = z.object({
  firstname: z
    .string()
    .regex(/^[A-Za-z ]+$/, 'Name must contain only letters')
    .min(2, 'Name must be at least 2 characters'),
  email: z.string().email("Please enter a valid email address"),
  pincode: z.string().regex(/^\d{6}$/, "Please enter a valid 6-digit pincode"),
})

export default function SignupScreen({ formData, setFormData }: SignupScreenProps) {
  const dispatch = useDispatch<AppDispatch>()
  const [city, setCity] = useState<string>("")
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({
    firstname: "",
    email: "",
    pincode: "",
    error: "",
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [pincodeValidating, setPincodeValidating] = useState<boolean>(false)
  const [pincodeValidated, setPincodeValidated] = useState<boolean>(false)

  useEffect(() => {
    if (formData.pincode && formData.pincode.length === 6 && /^\d{6}$/.test(formData.pincode)) {
      checkPincode(formData.pincode)
    }
  }, [])
  // Debounce function
  const debounce = (func: any, wait: number) => {
    let timeout: NodeJS.Timeout
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }

  const validateField = (fieldName: keyof FieldErrors, value: string) => {
    try {
      if (fieldName === "firstname") {
        signupSchema.shape.firstname.parse(value)
      } else if (fieldName === "email") {
        signupSchema.shape.email.parse(value)
      } else if (fieldName === "pincode") {
        signupSchema.shape.pincode.parse(value)
      }

      setFieldErrors((prev) => ({ ...prev, [fieldName]: "" }))
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setFieldErrors((prev) => ({ ...prev, [fieldName]: error.issues[0].message }))
      }
      return false
    }
  }

  const checkPincode = async (pin: string) => {
    // Clear previous errors and states
    setFieldErrors((prev) => ({ ...prev, pincode: "" }))
    setCity("")
    setPincodeValidated(false)

    // Basic format validation first
    if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
      setFieldErrors((prev) => ({ ...prev, pincode: "Please enter a valid 6-digit pincode" }))
      return false
    }

    setPincodeValidating(true)

    try {
      const response: any = await dispatch(fetchStateAndCity(pin))

      if (response?.payload?.code === 200 && response.payload.data?.result) {
        const c = response.payload.data.result.city ?? ""
        const state = response.payload.data.result.state ?? ""

        if (c && state) {
          setCity(`${c}, ${state}`)
          setCookie("city", c)
          setCookie("pincode", response.payload.data.result.postcode)
          dispatch(setStorePincode(response.payload.data.result.postcode))
          setPincodeValidated(true)
          return true
        } else {
          setFieldErrors((prev) => ({ ...prev, pincode: "Invalid pincode. Please check and try again." }))
          return false
        }
      } else {
        setFieldErrors((prev) => ({ ...prev, pincode: "Invalid pincode. Please check and try again." }))
        return false
      }
    } catch (error) {
      console.error("Pincode validation error:", error)
      setFieldErrors((prev) => ({ ...prev, pincode: "Unable to validate pincode. Please try again." }))
      return false
    } finally {
      setPincodeValidating(false)
    }
  }

  // Debounced pincode validation
  const debouncedPincodeCheck = useCallback(
    debounce((pin: string) => {
      if (pin.length === 6) {
        checkPincode(pin)
      }
    }, 500),
    [],
  )

  const handleInputChange = (field: keyof FormData, value: string) => {
    // Remove leading space
    const sanitizedValue = value.replace(/^\s+/, "");

    if (field === "pincode") {
      const numericValue = sanitizedValue.replace(/\D/g, ""); // only digits
      setFormData((prev) => ({ ...prev, pincode: numericValue }));
      setPincodeValidated(false);
      setCity("");

      if (numericValue.length === 0 || numericValue.length < 6) {
        setFieldErrors((prev) => ({ ...prev, pincode: "" }));
        setPincodeValidating(false);
      } else if (numericValue.length === 6) {
        debouncedPincodeCheck(numericValue);
      } else {
        setFieldErrors((prev) => ({
          ...prev,
          pincode: "Please enter a valid 6-digit pincode",
        }));
        setPincodeValidating(false);
      }
    } else {
      setFormData((prev) => ({ ...prev, [field]: sanitizedValue }));

      if (sanitizedValue.length > 0) {
        validateField(field as keyof FieldErrors, sanitizedValue);
      } else {
        setFieldErrors((prev) => ({ ...prev, [field]: "" }));
      }
    }
  };

  const getFirstNameAndLastName = (fullName: string) => {
    fullName = fullName.trim();
    const spaceIndex = fullName.indexOf(' ');
    if (spaceIndex === -1) {
      return {
        firstname: fullName,
        lastname: '',
      };
    }
    const firstname = fullName.substring(0, spaceIndex);
    const lastname = fullName.substring(spaceIndex + 1);

    return { firstname, lastname };
  };
  const handleRegister = async () => {
    // Validate all fields first
    const validation = signupSchema.safeParse(formData)
    if (!validation.success) {
      const errors: Partial<FieldErrors> = {}
      validation.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as keyof FieldErrors
        if (!errors[fieldName]) {
          errors[fieldName] = issue.message
        }
      })
      setFieldErrors((prev) => ({ ...prev, ...errors }))
      return
    }

    // Check if pincode is validated
    if (!pincodeValidated || !city) {
      setFieldErrors((prev) => ({ ...prev, pincode: "Please enter a valid pincode" }))
      return
    }

    setLoading(true)

    try {

      const { firstname, lastname } = getFirstNameAndLastName(formData.firstname);
      formData = { ...formData, firstname, lastname };
      const passFormData = {
        customer_id: formData.customer_id,
        email: formData.email,
        firstname: formData.firstname,
        lastname: formData.lastname,
        live_id: formData.live_id,
        telephone: formData.telephone,
        city: formData.city || getCookie('city'),
        pincode: formData.pincode || getCookie('pincode'),
        pageSource: formData.pageSource,
        devicetype: formData.devicetype,
        leadId: formData.leadId,
      }
      const resp = await userService.updateCustomerLogin({ ...passFormData })

      if (Object.keys(resp.data || {}).length === 0) {
        toast.error("Unable to register. Please try again.")
        return
      }
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackWebengageUser({
          id: formData.telephone,
          email: formData.email,
          firstname: formData.firstname,
          lastname: formData.lastname,
          phone: formData.telephone,
          Pincode: formData.pincode || '313001',
        });
        const phoneNumber = formData.telephone && `+91${formData.telephone.replace(/^\+91/, '')}`;
        trackEvent('Registration Success', {
          customer_id: phoneNumber,
          email: formData.email,
          phone: phoneNumber,
          source: formData.pageSource,
          method: "Register",
          device: formData.devicetype
        })
      }
      dispatch(setSignUpData({ ...formData }))
      if (formData?.leadId) {
        setCookie("leadIdjour", formData?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: "/",
        })
        setCookie("leadIdjourMob", formData.telephone, {
          maxAge: 1 * 24 * 60 * 60,
          path: "/",
        })
      }

      dispatch(setLoginModalState(false));
      showCustomSuccessToast(formData?.firstname ? `Successfully Signed in as ${formData?.firstname}` : `Account created successfully`);
    } catch (e: any) {
      setFieldErrors((prev) => ({ ...prev, error: `${e.message || "Something went wrong."}` }))
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = () => {
    return (
      formData.firstname.length >= 2 &&
      formData.email.includes("@") &&
      formData.pincode.length === 6 &&
      pincodeValidated &&
      city &&
      !fieldErrors.firstname &&
      !fieldErrors.email &&
      !fieldErrors.pincode &&
      !pincodeValidating
    )
  }

  const getPincodeFieldClass = () => {
    if (pincodeValidating) return "border-secondary700"
    if (fieldErrors.pincode) return "border-red-500"
    if (pincodeValidated && city) return "border-secondary700"
    return ""
  }

  const getPincodeMessage = () => {
    if (pincodeValidating) {
      return <p className="text-xs text-left text-secondary700 mt-1">Validating pincode...</p>
    }
    if (fieldErrors.pincode) {
      return <p className="text-xs text-left text-red-500 mt-1">{fieldErrors.pincode}</p>
    }
    if (pincodeValidated && city) {
      return <p className="text-xs text-left text-secondary700 mt-1">{city}</p>
    }
    return null
  }

  return (
    <SheetHeader>
      <SheetTitle className="px-2 pb-2 flex items-center gap-2 leading-6 text-left text-secondarytext text-lg font-pangramregular font-medium">
        <p>Complete Your Signup</p>
      </SheetTitle>
      <p className="md:hidden" />
      <SheetDescription className="px-2 pt-2">
        <div className="max-w-md space-y-4">
          <div className="space-y-4 mb-4">
            {/* Full Name Field */}
            <div>
              <Input
                placeholder="Full Name"
                name="Full Name"
                value={formData.firstname}
                onChange={(e) => handleInputChange("firstname", e.target.value)}
                className={`my-2 text-secondarytext ${fieldErrors.firstname ? "border-red-500" : ""}`}
              />
              {fieldErrors.firstname && <p className="text-xs text-left text-red-500 mt-1">{fieldErrors.firstname}</p>}
            </div>

            {/* Email Field */}
            <div>
              <Input
                placeholder="Email"
                name="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`my-2 text-secondarytext ${fieldErrors.email ? "border-red-500" : ""}`}
              />
              {fieldErrors.email && <p className="text-xs text-left text-red-500 mt-1">{fieldErrors.email}</p>}
            </div>

            {/* Pincode Field */}
            <div >
              <Input
                placeholder="Pin code"
                name="Pin code"
                value={formData.pincode}
                onChange={(e) => handleInputChange("pincode", e.target.value)}
                className={`my-2 text-secondarytext ${getPincodeFieldClass()}`}
                maxLength={6}
                inputMode="numeric"
                pattern="[0-9]*"
              />
              {getPincodeMessage()}
            </div>
          </div>
          {fieldErrors.error && <p className="text-xs text-left text-red-500 mt-1">{fieldErrors.error}</p>}
          <ButtonComponent
            buttonName={loading ? "Creating Account…" : "Create Account"}
            onClick={handleRegister}
            disabled={loading || !isFormValid()}
          />
        </div>
      </SheetDescription>
    </SheetHeader>
  )
}