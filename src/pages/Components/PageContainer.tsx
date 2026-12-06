import { type PropsWithChildren, type ReactElement } from 'react'

/**
 * Shared page wrapper so every page (and the nav bar) has the same left edge.
 * `narrow` keeps long-form content to a readable line length without re-centering it.
 */
export function PageContainer ({ narrow = false, className = '', children }: PropsWithChildren<{ narrow?: boolean, className?: string }>): ReactElement {
  return (
    <div className={`mx-auto w-full max-w-5xl px-4 ${className}`}>
      {narrow ? <div className='max-w-3xl'>{children}</div> : children}
    </div>
  )
}
