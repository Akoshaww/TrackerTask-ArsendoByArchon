import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'glass' | 'gradient' | 'vip'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

const base =
  'relative inline-flex items-center justify-center transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<ButtonVariant, string> = {
  // Glass / Blur 
  glass:
    'backdrop-blur-md bg-white/10 ring-1 ring-gray-300 border border-white/20 px-2 py-3 rounded-2xl font-semibold text-white shadow-2xl hover:bg-gradient-to-tr hover:from-orange-500/80 hover:to-rose-500/80 group',

  // 2️Gradient glow 
  gradient:
    'px-8 py-3 font-bold text-white rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 border-b-4 border-blue-800 hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:scale-105 active:scale-95',

  //VIP animated border
  vip:
    'p-[2px] rounded-full overflow-hidden group',
}

export const Button = ({
  variant = 'glass',
  className = '',
  children,
  ...props
}: ButtonProps) => {
  // 🔥 Особая разметка для VIP
  if (variant === 'vip') {
    return (
      <button {...props} className={`${base} ${variants.vip} ${className}`}>
        <span className="absolute inset-0 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 animate-spin-slow opacity-70" />
        <span className="relative block px-8 py-3 rounded-full bg-slate-950 hover:bg-transparent transition-all duration-500">
          <span className="text-white font-medium tracking-wider">
            {children}
          </span>
        </span>
      </button>
    )
  }

  return (
    <button
      {...props}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {variant === 'glass' ? (
        <span className="bg-linear-to-r from-orange-300 to-rose-300 bg-clip-text text-transparent group-hover:text-white transition-colors">
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  )
}
