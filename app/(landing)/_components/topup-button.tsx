'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { AuthModal } from '@/components/widget/auth'
import { useAppSelector } from '@/lib/redux/hooks'
import { selectIsAuthenticated } from '@/lib/redux/slices/authSlice'

/** Mở trang nạp coin. Chưa đăng nhập thì hỏi đăng nhập trước, xong sẽ tự chuyển trang. */
export function TopupButton({ className }: { className?: string }) {
  const router = useRouter()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const [authOpen, setAuthOpen] = useState(false)
  const [shouldNavigate, setShouldNavigate] = useState(false)

  useEffect(() => {
    if (isAuthenticated && shouldNavigate) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShouldNavigate(false)
      router.push('/topup')
      toast.success('Đăng nhập thành công! Đang mở trang nạp coin.')
    }
  }, [isAuthenticated, shouldNavigate, router])

  const handleClick = () => {
    if (isAuthenticated) {
      router.push('/topup')
      return
    }
    setShouldNavigate(true)
    setAuthOpen(true)
  }

  return (
    <>
      <button type="button" onClick={handleClick} className={className}>
        Nạp coin
      </button>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
