'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

type AuthBrandProps = {
  className?: string
}

/** Compact brand lockup for auth surfaces */
export function AuthBrand({ className }: AuthBrandProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <Image
        src="/assets/logo/CHAM-Flora.png"
        alt="CHẠM Flora"
        width={1920}
        height={1051}
        sizes="140px"
        className="h-[4.5rem] w-auto"
      />
    </div>
  )
}
