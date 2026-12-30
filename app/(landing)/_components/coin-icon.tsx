import Image from 'next/image'
import { cn } from '@/lib/utils'

export function CoinIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/assets/garden/coin.webp"
      alt=""
      width={64}
      height={64}
      unoptimized
      className={cn('shrink-0 object-contain', className)}
    />
  )
}
