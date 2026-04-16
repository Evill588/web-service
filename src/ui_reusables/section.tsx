import type { ReactNode } from "react"

type SectionProps = {
  children: ReactNode
  id?: string
  className?: string
}

export const Ysection = ({ children, id, className = "" }: SectionProps) => {
  return (
    <section id={id} className={`py-24 ${className}`}>
      {children}
    </section>
  )
}