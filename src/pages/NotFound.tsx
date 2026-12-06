import { type ReactElement } from 'react'
import { Link } from 'react-router-dom'

export function NotFound (): ReactElement {
  return (
    <div className='w-[87.5%] md:w-3/4 mx-auto pt-12'>
      <h1 className='font-bold text-3xl pb-2'>Page not found</h1>
      <p className='text-stone-600 pb-4'>That page doesn&apos;t exist.</p>
      <Link to='/' className='underline'>Back to home</Link>
    </div>
  )
}
