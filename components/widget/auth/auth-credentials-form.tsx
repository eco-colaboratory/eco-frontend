'use client'

import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { authFieldClass } from './auth-form-field'

export type AuthCredentials = {
  account: string
  password: string
}

type AuthCredentialsFormProps = {
  mode: 'login' | 'register'
  submitLabel: string
  className?: string
  isLoading?: boolean
  onSubmit?: (credentials: AuthCredentials) => void | Promise<void>
}

export function AuthCredentialsForm({
  mode,
  submitLabel,
  className,
  isLoading = false,
  onSubmit,
}: AuthCredentialsFormProps) {
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!account.trim() || !password) return
    await onSubmit?.({ account: account.trim(), password })
  }

  const accountId = `${mode}-account`
  const passwordId = `${mode}-password`

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-3.5', className)} noValidate>
      <div className="space-y-1.5">
        <Label
          htmlFor={accountId}
          className="text-[0.95rem] font-semibold text-ink"
        >
          {mode === 'login' ? 'Email hoặc tên đăng nhập' : 'Email'}
        </Label>
        <Input
          id={accountId}
          name="account"
          type={mode === 'login' ? 'text' : 'email'}
          autoComplete={mode === 'login' ? 'username' : 'email'}
          placeholder={mode === 'login' ? 'you@email.com hoặc username' : 'you@example.com'}
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          required
          disabled={isLoading}
          className={authFieldClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor={passwordId}
          className="text-[0.95rem] font-semibold text-ink"
        >
          Mật khẩu
        </Label>
        <div className="relative">
          <Input
            id={passwordId}
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            disabled={isLoading}
            className={cn(authFieldClass, 'pr-11')}
          />
          <button
            type="button"
            className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-ink-soft hover:text-ink focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ink"
            onClick={() => setShowPassword((value) => !value)}
            disabled={isLoading}
            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            aria-pressed={showPassword}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden />
            ) : (
              <Eye className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-game mt-2 w-full"
      >
        {submitLabel}
      </button>
    </form>
  )
}
