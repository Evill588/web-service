import type { ReactNode } from "react"

type AProps = {
  children: ReactNode
  variant: "primary" | "secondary" | "ghost"
  className?: string
  href: string
  target?: string
}

export const Ya = ({
  children,
  variant = "primary",
  className = "",
  href, 
  target,
}: AProps) => {

  const base_main = "px-6 py-3 rounded-xl font-medium transition duration-300"
  const base_nav = "py-2 rounded-xl font-medium transition duration-300"

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:shadow-md hover:scale-[1.02]",
    secondary:
      "bg-white border border-slate-200 text-slate-900 hover:bg-slate-50",
    ghost:
      "text-slate-600 hover:text-slate-900",
  }

  return (
    <a
      href={href} target={target}
      className={`${variant === "ghost" ? base_nav : base_main} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}