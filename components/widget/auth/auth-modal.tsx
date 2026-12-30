'use client'

import { useEffect, useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LoginForm } from './login-form'
import { RegisterForm } from './register-form'
import { AnimatedAuthDialog } from './animated-auth-dialog'
import { AuthBrand } from './auth-brand'

export type AuthTab = 'login' | 'register'

type AuthModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultTab?: AuthTab
}

const TAB_HINT: Record<AuthTab, string> = {
  login: 'Chào bạn quay lại khu vườn.',
  register: 'Tạo tài khoản để có mảnh vườn riêng.',
}

const TABS: { id: AuthTab; label: string }[] = [
  { id: 'login', label: 'Đăng nhập' },
  { id: 'register', label: 'Đăng ký' },
]

export function AuthModal({ open, onOpenChange, defaultTab = 'login' }: AuthModalProps) {
  const [tab, setTab] = useState<AuthTab>(defaultTab)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!open) setTab(defaultTab)
  }, [open, defaultTab])

  const activeTab = TABS.find((t) => t.id === tab) ?? TABS[0]

  return (
    <AnimatedAuthDialog
      open={open}
      onOpenChange={onOpenChange}
      contentClassName="sheet"
    >
      <DialogPrimitive.Title className="sr-only">{activeTab.label}</DialogPrimitive.Title>

      <div className="relative rounded-t-[1.1rem] bg-sky-soft px-6 pb-5 pt-6">
        <DialogPrimitive.Close
          className="absolute right-2.5 top-2.5 grid size-11 place-items-center rounded-xl hover:bg-white/70 focus-visible:outline-3 focus-visible:outline-ink"
          aria-label="Đóng"
        >
          <X className="size-5" aria-hidden />
        </DialogPrimitive.Close>

        <AuthBrand />

        <div className="mt-5 grid grid-cols-2 gap-3" role="tablist" aria-label="Loại tài khoản">
          {TABS.map((item) => (
            <button
              key={item.id}
              id={`auth-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              aria-controls="auth-panel"
              className={cn('btn-game btn-sm', tab !== item.id && 'btn-paper')}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div id="auth-panel" className="px-6 pb-7 pt-5" role="tabpanel" aria-labelledby={`auth-tab-${tab}`}>
        <DialogPrimitive.Description className="mb-4">{TAB_HINT[tab]}</DialogPrimitive.Description>
        {tab === 'login' ? (
          <LoginForm onSuccess={() => onOpenChange(false)} />
        ) : (
          <RegisterForm onSuccess={() => onOpenChange(false)} />
        )}
      </div>
    </AnimatedAuthDialog>
  )
}
