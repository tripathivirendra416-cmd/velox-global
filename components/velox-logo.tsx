import { useId } from 'react'
import { LOGO } from '@/lib/logo'
import { cn } from '@/lib/utils'

export function VeloxLogo({ className, title = 'VELOX' }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={cn('size-8', className)} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="10" x2="0" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00F0FF" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={`${id}a`} x1="5" y1="0" x2="59" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00F0FF" />
          <stop offset="1" stopColor="#9333EA" />
        </linearGradient>
        <filter id={`${id}g`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id}g)`}>
        <path d={LOGO.leftBlade} fill={`url(#${id}b)`} />
        <path d={LOGO.rightBlade} fill={`url(#${id}b)`} />
      </g>
      <path d={LOGO.innerLeft} fill="#05080F" fillOpacity="0.55" />
      <path d={LOGO.innerRight} fill="#05080F" fillOpacity="0.55" />
      <path d={LOGO.arc} fill="none" stroke={`url(#${id}a)`} strokeWidth="2.6" strokeLinecap="round" filter={`url(#${id}g)`} />
      <circle cx={LOGO.core.cx} cy={LOGO.core.cy} r={LOGO.core.r} fill="#FFFFFF" filter={`url(#${id}g)`} />
    </svg>
  )
}
