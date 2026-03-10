"use client"

import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { z } from "zod"

interface TelephoneInputProps {
  value: string
  onChange: (value: string, isValid: boolean) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  name?: string
  required?: boolean
  autoValidate?: boolean
}

// Regex: start with 6-9, exactly 10 digits
const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number starting with 6-9")

export default function TelephoneInput({
  value,
  onChange,
  placeholder = "Phone Number",
  className = "",
  disabled = false,
  name = "telephone",
  required = true,
  autoValidate = true,
}: TelephoneInputProps) {
  const [error, setError] = useState<string>("")
  const [isValid, setIsValid] = useState<boolean>(false)

  // Auto-validate on mount if value exists
  useEffect(() => {
    if (autoValidate && value && value.trim().length > 0) {
      validatePhone(value)
    }
  }, [])

  const validatePhone = (inputValue: string): boolean => {
    try {
      if (!required && inputValue.trim().length === 0) {
        setError("")
        setIsValid(true)
        return true
      }

      phoneSchema.parse(inputValue)
      setError("")
      setIsValid(true)
      return true
    } catch (validationError) {
      if (validationError instanceof z.ZodError) {
        setError(validationError.issues[0].message)
        setIsValid(false)
        return false
      }
      setIsValid(false)
      return false
    }
  }

  const handleInputChange = (inputValue: string) => {
    // Allow only numeric input
    let numericValue = inputValue.replace(/\D/g, "")

    // Prevent first digit 0-5
    if (numericValue.length === 1 && /^[0-5]$/.test(numericValue)) {
      numericValue = "" // clear first digit if 0-5
    }

    let valid = false
    if (numericValue.length === 0) {
      setError("")
      setIsValid(!required)
      valid = !required
    } else {
      valid = validatePhone(numericValue)
    }

    onChange(numericValue, valid)
  }

  const getFieldClass = () => {
    let classes = `my-2 text-secondarytext ${className}`
    if (error) {
      classes += " border-red-500"
    } else if (isValid && value.trim().length === 10) {
      classes += " border-secondary400"
    }
    return classes
  }

  return (
    <div>
      <Input
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={(e) => handleInputChange(e.target.value)}
        className={getFieldClass()}
        disabled={disabled}
        maxLength={10}
        inputMode="numeric"
        pattern="[0-9]*"
        type="tel"
        autoComplete="tel"
      />
      {error && <p className="text-xs text-left text-red-500">{error}</p>}
    </div>
  )
}

// Export types for consumers
export type { TelephoneInputProps }
