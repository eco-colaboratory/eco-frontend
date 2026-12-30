'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export const authFieldClass =
  'field w-full px-4 md:text-base'

type AuthFormFieldProps = {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}

export function AuthFormField({ id, label, error, children, className }: AuthFormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <Label htmlFor={id} className="text-[0.95rem] font-semibold text-ink">
        {label}
      </Label>
      {children}
      {error ? (
        <p className="text-[0.9rem] text-[#a92525]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

type AuthTextFieldProps = {
  id: string
  label: string
  type?: string
  autoComplete?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  error?: string
  disabled?: boolean
  className?: string
}

export function AuthTextField({
  id,
  label,
  type = 'text',
  autoComplete,
  placeholder,
  value,
  onChange,
  error,
  disabled,
  className,
}: AuthTextFieldProps) {
  return (
    <AuthFormField id={id} label={label} error={error} className={className}>
      <Input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={authFieldClass}
      />
    </AuthFormField>
  )
}
