import { type ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { Title } from './Components/GridItems'
import { PageContainer } from './Components/PageContainer'

export function NotFound (): ReactElement {
  return (
    <PageContainer className='pt-12'>
      <Title>Page not found</Title>
      <p className='text-stone-600 pt-2 pb-4'>That page doesn&apos;t exist.</p>
      <Link to='/' className='underline'>Back to home</Link>
    </PageContainer>
  )
}
