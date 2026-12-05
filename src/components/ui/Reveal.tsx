import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "article" | "li" | "section" | "p" | "span" | "header"
  once?: boolean
} & Omit<HTMLMotionProps<"div">, "children" | "initial" | "whileInView" | "transition">

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  as = "div",
  once = true,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div

  if (reduce) {
    return (
      <Comp className={className} {...rest}>
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
