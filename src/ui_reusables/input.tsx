import type { InputHTMLAttributes } from "react"

export const Yinput = (props: InputHTMLAttributes) => {
  return (
    <input
      {...props}
      className="
        w-full
        px-4 py-3
        rounded-xl
        border border-slate-200
        focus:outline-none
        focus:ring-2
        focus:ring-blue-400
        bg-white
      "
    />
  )
}