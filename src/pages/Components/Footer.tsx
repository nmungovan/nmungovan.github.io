import { type ReactElement } from 'react'
import { GITHUB_URL, LINKEDIN_URL } from './links'

export const Footer = (): ReactElement => {
  return (
    <>
      <hr className='mt-10' />
      <footer className='px-4 py-5'>
        <ul className='flex flex-wrap justify-center gap-x-6 gap-y-2 sm:gap-x-10'>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li><a href="/#/resume">Resume</a></li>
          <li><a href="/#/projects">Projects</a></li>
        </ul>
      </footer>
    </>
  )
}
