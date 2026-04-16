import type { ReactNode } from "react"

type BadgeProps = {
  children: ReactNode
}

export const Ybadge = ({ children }: BadgeProps) => {
  return (
    <span className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium inline-block">
      {children}
    </span>
  )
}