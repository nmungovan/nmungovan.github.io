import { type ReactElement, type PropsWithChildren } from 'react'

export function Title ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<h1 className='font-bold text-xl mt-3'>{children}</h1>)
}
