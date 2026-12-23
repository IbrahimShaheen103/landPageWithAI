import type { ComponentProps } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ink'
export type ButtonSize = 'md' | 'sm'

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-yellow text-ink hover:bg-yellow/90',
  secondary: 'border border-line bg-surface text-ink hover:bg-paper',
  ink: 'bg-ink text-light-on-night hover:bg-night',
}

const sizeClasses: Record<ButtonSize, string> = {
  md: 'button-md px-3 py-2',
  sm: 'button-sm px-2 py-1',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type ?? 'button'}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-lg transition duration-300 ease-base active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className ?? '',
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  )
}
