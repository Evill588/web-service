import type { ReactNode } from "react"

type titleProps = {
    children: ReactNode, 
    variant: "header" | "main" 
    className?: string
}

type descriptionProps = {
    children: ReactNode, 
    className?: string
}


export const Ytitle = ({children, variant, className}: titleProps) => {

    const base = "text-slate-800 font-semibold my-2"; 

    const variants = {
        header: "text-6xl font-bold", 
        main: "text-2xl", 
    };

  return (
    <h2 className={`${base} ${variants[variant]} ${className}`}>
        {children}
    </h2>
  )
}

export const Ytitle_sm = ({children = "", className = ""}) => {
    return (
        <span className={`text-blue-600 font-medium ${className}`}>
            {children}
        </span>
    )
}

export const Ydescription = ({children, className}: descriptionProps) => {
    return (
        <p className={`text-sm my-2.5 ${className}`}>
            {children}
        </p>
    )
}