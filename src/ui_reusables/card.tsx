import type { ReactNode } from "react"

type CardProps = {
  children: ReactNode
  className?: string
}

export const Ycard = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`
        bg-white
        border border-slate-200
        rounded-2xl
        shadow-sm
        hover:shadow-md
        transition
        duration-300
        ${className}
      `}
    >
      {children}
    </div>
  )
}