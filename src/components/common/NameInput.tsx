"use client"

import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { z } from "zod"

interface NameInputProps {
  value: string
  onChange: (value: string, isValid: boolean) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  name?: string
  minLength?: number
  maxLength?: number
  allowNumbers?: boolean
  allowSpecialChars?: boolean
  required?: boolean
  autoValidate?: boolean // Whether to validate on mount if value exists
}

const createNameSchema = (minLength: number, allowNumbers: boolean, allowSpecialChars: boolean) => {
  let pattern = "^[A-Za-z"

  if (allowNumbers) {
    pattern += "0-9"
  }

  if (allowSpecialChars) {
    pattern += "\\s\\-\\'"
  } else {
    pattern += "\\s"
  }

  pattern += "]+$"

  return z
    .string()
    .regex(new RegExp(pattern), allowNumbers || allowSpecialChars
      ? 'Name contains invalid characters'
      : 'Name must contain only letters and spaces')
    .min(minLength, `Name must be at least ${minLength} characters`)
}

export default function NameInput({
  value,
  onChange,
  placeholder = "Full Name",
  className = "",
  disabled = false,
  name = "name",
  minLength = 2,
  maxLength,
  allowNumbers = false,
  allowSpecialChars = false,
  required = true,
  autoValidate = true,
}: NameInputProps) {
  const [error, setError] = useState<string>("")
  const [isValid, setIsValid] = useState<boolean>(false)

  const nameSchema = createNameSchema(minLength, allowNumbers, allowSpecialChars)

  // Auto-validate on mount if value exists
  useEffect(() => {
    if (autoValidate && value && value.trim().length > 0) {
      validateName(value)
    }
  }, [])

  const validateName = (inputValue: string): boolean => {
    try {
      if (!required && inputValue.trim().length === 0) {
        setError("")
        setIsValid(true)
        return true
      }

      nameSchema.parse(inputValue)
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
    // Remove leading spaces but allow internal spaces
    const sanitizedValue = inputValue.replace(/^\s+/, "")

    // Apply max length if specified
    const finalValue = maxLength ? sanitizedValue.slice(0, maxLength) : sanitizedValue

    // Validate the input
    let valid = false
    if (finalValue.length === 0) {
      setError("")
      setIsValid(!required) // Valid if not required, invalid if required
      valid = !required
    } else {
      valid = validateName(finalValue)
    }

    // Call parent onChange with value and validation status
    onChange(finalValue, valid)
  }

  const getFieldClass = () => {
    let classes = `my-2 text-secondarytext ${className}`

    if (error) {
      classes += " border-red-500"
    } else if (isValid && value.trim().length > 0) {
      classes += "border-primary400"
    }

    return classes
  }

  const getCharacterCount = () => {
    if (maxLength) {
      return (
        <p className="text-xs text-right text-gray-500 mt-1">
          {value.length}/{maxLength}
        </p>
      )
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
        disabled={disabled}
        maxLength={maxLength}
        type="text"
        autoComplete="name"
      />
      {error && <p className="text-xs text-left text-red-500 mt-1">{error}</p>}
      {getCharacterCount()}
    </div>
  )
}

// Export types for consumers
export type { NameInputProps }