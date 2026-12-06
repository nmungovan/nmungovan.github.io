import { type ReactElement, type PropsWithChildren } from 'react'

// heading scale: page title (h1) text-3xl, section (h2) text-xl, item (h3) text-lg
export function Title ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<h1 className='font-bold text-3xl'>{children}</h1>)
}

export function SectionTitle ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<h2 className='font-semibold text-xl'>{children}</h2>)
}
