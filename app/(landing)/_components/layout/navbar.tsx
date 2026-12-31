'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { AuthModal, UserMenuDropdown } from '@/components/widget/auth'
import { useAppSelector } from '@/lib/redux/hooks'
import { selectIsAuthenticated, selectUser } from '@/lib/redux/slices/authSlice'
import { TopupButton } from '../topup-button'

/**
 * Thanh trên cùng. Ở trang chủ nó nổi trên tranh, các mục nội dung nằm ở dải tab của cuốn sách.
 * Ở trang tải game nó nằm yên trên đầu cảnh vườn, không chạy theo khi cuộn.
 * Trang quản trị và đăng xuất nằm trong menu tài khoản.
 */
export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [authOpen, setAuthOpen] = useState(false)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const user = useAppSelector(selectUser)
  const displayName = user?.username || user?.name || 'bạn'

  return (
    <header
      className={cn(
        'pointer-events-none inset-x-0 top-0 z-50',
        isHome ? 'fixed' : 'absolute',
      )}
    >
      <div className="flex h-[4.25rem] items-center justify-between gap-2 px-3 *:pointer-events-auto sm:px-8">
        <Link href="/#hero" className="shrink-0 rounded-xl">
          <Image
            src="/assets/logo/CHAM-Flora.png"
            alt="CHẠM Flora"
            data-home-logo
            width={1920}
            height={1051}
            preload
            sizes="110px"
            className="h-10 w-auto sm:h-[3.25rem]"
          />
        </Link>

        <nav aria-label="Chính" className="flex items-center gap-1.5 sm:gap-2 max-sm:[&_.btn-game]:px-2.5 max-sm:[&_.btn-game]:text-sm">
          {isAuthenticated ? (
            <UserMenuDropdown displayName={displayName} />
          ) : (
            <button type="button" onClick={() => setAuthOpen(true)} className="btn-game btn-paper btn-sm">
              Đăng nhập
            </button>
          )}
          <TopupButton className="btn-game btn-paper btn-sm" />
          {pathname === '/download' ? null : (
            <Link href="/download" className="btn-game btn-sm">
              Tải game
            </Link>
          )}
        </nav>
      </div>

      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </header>
  )
}
