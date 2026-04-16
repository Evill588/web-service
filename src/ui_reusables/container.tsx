import type { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
}

export const Ycontainer = ({ children, className = "" }: ContainerProps) => {
  return (
    <div className={`max-w-7xl mx-auto px-6 ${className}`}>
      {children}
    </div>
  )
}