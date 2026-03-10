/* 
To use this commpoent 

const handlePincodeChange = (value: string, isValid: boolean, cityStateStr?: string) => {
    setFormData((prev) => ({ ...prev, pincode: value }));
};
<PincodeInput
    value={formData.pincode}
    onChange={handlePincodeChange}
    placeholder="Pin code"
    name="Pin code"
/>
*/
"use client"

import { Input } from "@/components/ui/input"
import { fetchStateAndCity } from "@/store/features/commonSlice"
import { setStorePincode } from "@/store/features/storeLocationSlice"
import type { AppDispatch } from "@/store"
import { setCookie } from "cookies-next"
import { useCallback, useEffect, useState } from "react"
import { useDispatch } from "react-redux"

interface PincodeInputProps {
    value: string
    onChange: (value: string, isValid: boolean, cityState?: string) => void
    placeholder?: string
    className?: string
    disabled?: boolean
    name?: string
    autoValidate?: boolean // Whether to validate on mount if value exists
}

interface PincodeValidationResult {
    isValid: boolean
    city?: string
    state?: string
    error?: string
}

export default function PincodeInput({
    value,
    onChange,
    placeholder = "Pin code",
    className = "",
    disabled = false,
    name = "pincode",
    autoValidate = true,
}: PincodeInputProps) {
    const dispatch = useDispatch<AppDispatch>()
    const [cityState, setCityState] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [isValidating, setIsValidating] = useState<boolean>(false)
    const [isValidated, setIsValidated] = useState<boolean>(false)

    // Auto-validate on mount if value exists
    useEffect(() => {
        if (autoValidate && value && value.length === 6 && /^\d{6}$/.test(value)) {
            validatePincode(value)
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

    const validatePincode = async (pin: string): Promise<PincodeValidationResult> => {
        // Clear previous states
        setError("")
        setCityState("")
        setIsValidated(false)

        // Basic format validation first
        if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
            const errorMsg = "Please enter a valid 6-digit pincode"
            setError(errorMsg)
            return { isValid: false, error: errorMsg }
        }

        setIsValidating(true)

        try {
            const response: any = await dispatch(fetchStateAndCity(pin))

            if (response?.payload?.code === 200 && response.payload.data?.result) {
                const city = response.payload.data.result.city ?? ""
                const state = response.payload.data.result.state ?? ""

                if (city && state) {
                    const cityStateStr = `${city}, ${state}`
                    setCityState(cityStateStr)
                    setCookie("city", city)
                    setCookie("pincode", response.payload.data.result.postcode)
                    dispatch(setStorePincode(response.payload.data.result.postcode))
                    setIsValidated(true)

                    return {
                        isValid: true,
                        city,
                        state
                    }
                } else {
                    const errorMsg = "Invalid pincode. Please check and try again."
                    setError(errorMsg)
                    return { isValid: false, error: errorMsg }
                }
            } else {
                const errorMsg = "Invalid pincode. Please check and try again."
                setError(errorMsg)
                return { isValid: false, error: errorMsg }
            }
        } catch (error) {
            console.error("Pincode validation error:", error)
            const errorMsg = "Unable to validate pincode. Please try again."
            setError(errorMsg)
            return { isValid: false, error: errorMsg }
        } finally {
            setIsValidating(false)
        }
    }

    // Debounced pincode validation
    const debouncedPincodeCheck = useCallback(
        debounce(async (pin: string) => {
            if (pin.length === 6) {
                const result = await validatePincode(pin)
                onChange(pin, result.isValid, result.city && result.state ? `${result.city}, ${result.state}` : undefined)
            }
        }, 500),
        [onChange],
    )

    const handleInputChange = (inputValue: string) => {
        // Remove leading space and keep only digits
        const sanitizedValue = inputValue.replace(/^\s+/, "").replace(/\D/g, "")

        onChange(sanitizedValue, false)

        // Reset validation states
        setIsValidated(false)
        setCityState("")
        setError("")


        if (sanitizedValue.length === 0) {
            setError("")
            setIsValidating(false)
            onChange(sanitizedValue, false)
        } else if (sanitizedValue.length < 6) {
            // ✅ just update value, no error, no validation yet
            setError("")
            setIsValidating(false)
            onChange(sanitizedValue, false)
        } else if (sanitizedValue.length === 6) {
            // ✅ only when full 6 digits typed, start debounced validation
            debouncedPincodeCheck(sanitizedValue)
        } else {
            // ❌ >6 digits not allowed, show error
            const errorMsg = "Please enter a valid 6-digit pincode"
            setError(errorMsg)
            setIsValidating(false)
            onChange(sanitizedValue, false)
        }

    }

    const getFieldClass = () => {
        let classes = `my-2 text-secondarytext ${className}`

        if (isValidating) classes += " border-secondary400"
        else if (error) classes += " border-red-500"
        else if (isValidated && cityState) classes += " border-secondary400"

        return classes
    }

    const getMessage = () => {
        if (isValidating) {
            return <p className="text-xs text-left text-secondary700 mt-0">Validating pincode...</p>
        }
        if (error) {
            return <p className="text-xs text-left text-red-500 mt-0">{error}</p>
        }
        if (isValidated && cityState) {
            return <p className="text-xs text-left text-successColor mt-0">{cityState}</p>
        }
        return null
    }

    return (
        <div>
            <Input
                placeholder={placeholder}
                name={name}
                value={value}
                onChange={(e) => handleInputChange(e.target.value)}
                className={getFieldClass()}
                maxLength={6}
                inputMode="numeric"
                pattern="[0-9]*"
                disabled={disabled || isValidating}
            />
            {getMessage()}
        </div>
    )
}

// Export types for consumers
export type { PincodeInputProps, PincodeValidationResult }