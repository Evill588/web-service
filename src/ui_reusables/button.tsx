import type { ReactNode } from "react"

type ButtonProps = {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost"
  className?: string
  onClick?: () => void
}

export const Ybutton = ({
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {

  const base = "px-6 py-3 rounded-xl font-medium transition duration-300"

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:shadow-md hover:scale-[1.02]",
    secondary:
      "bg-white border border-slate-200 text-slate-900 hover:bg-slate-50",
    ghost:
      "text-slate-600 hover:text-slate-900",
  }

  return (
    <button onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}