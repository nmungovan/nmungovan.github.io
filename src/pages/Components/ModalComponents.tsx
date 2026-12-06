import { type PropsWithChildren, type ReactElement } from 'react'

// project detail text blocks; the title is the page's h1, the rest are plain paragraphs
export function ModalTitle ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<h1 className='font-bold text-3xl text-left pt-3'>{children}</h1>)
}

export function ModalSubtitle ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<p className='font-semibold text-xl text-left pt-3'>{children}</p>)
}

export function ModalDates ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<p className='font-semibold text-left pt-3'>{children}</p>)
}

export function ModalDesc ({ children }: PropsWithChildren<unknown>): ReactElement {
  return (<p className='font-normal text-left pt-3 whitespace-pre-line'>{children}</p>)
}
