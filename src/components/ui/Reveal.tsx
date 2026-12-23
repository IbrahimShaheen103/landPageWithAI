import type { ComponentProps } from 'react'
import { useReveal } from '../../hooks/useReveal'

export type RevealProps = ComponentProps<'div'>

export function Reveal({ className, children, ...rest }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  const classes = [
    'transition duration-700 ease-base',
    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={ref} className={classes} {...rest}>
      {children}
    </div>
  )
}
