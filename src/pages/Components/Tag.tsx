import { type PropsWithChildren, type ReactElement } from 'react'

const variants = {
  dark: 'bg-stone-800 text-slate-50 text-sm px-3 py-1',
  light: 'bg-stone-200 text-stone-800 text-sm px-3 py-1 rounded whitespace-nowrap'
}

export function Tag ({ variant = 'dark', children }: PropsWithChildren<{ variant?: keyof typeof variants }>): ReactElement {
  return (<li className={variants[variant]}>{children}</li>)
}

export function TagList ({ label, className = '', children }: PropsWithChildren<{ label: string, className?: string }>): ReactElement {
  return (<ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>{children}</ul>)
}
