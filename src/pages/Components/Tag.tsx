import { type PropsWithChildren, type ReactElement } from 'react'

const variants = {
  dark: 'bg-stone-800 text-slate-50 text-sm px-3 py-1 rounded',
  light: 'bg-stone-200 text-stone-800 text-sm px-3 py-1 rounded'
}

export function Tag ({ variant = 'dark', className = '', children }: PropsWithChildren<{ variant?: keyof typeof variants, className?: string }>): ReactElement {
  return (<li className={`${variants[variant]} ${className}`}>{children}</li>)
}

export function TagList ({ label, className = '', children }: PropsWithChildren<{ label: string, className?: string }>): ReactElement {
  return (<ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>{children}</ul>)
}
