'use client'

import { useLandingAuth } from '@/hooks/useLandingAuth'
import { AuthCredentialsForm, type AuthCredentials } from './auth-credentials-form'

type LoginFormProps = {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, isLoading, error } = useLandingAuth()

  const handleSubmit = async (credentials: AuthCredentials) => {
    await login(credentials, onSuccess)
  }

  return (
    <div className="space-y-3">
      {error ? (
        <p
          className="rounded-2xl bg-[#ffe1de] px-4 py-3 text-[0.95rem] text-[#8f1f1f]"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <AuthCredentialsForm
        mode="login"
        submitLabel={isLoading ? 'Đang xử lý…' : 'Đăng nhập'}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
