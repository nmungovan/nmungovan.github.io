import { type ReactElement } from 'react'
import { GITHUB_URL, LINKEDIN_URL } from './links'

export const Footer = (): ReactElement => {
  return (
    <>
      <hr className='mt-10' />
      <footer className='flex justify-center px-5 py-5'>
        <ul className='flex'>
          <li className='px-5'>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
          <li className='px-5'>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li className='px-5'><a href="/#/resume">Resume</a></li>
          <li className='px-5'><a href="/#/projects">Projects</a></li>
        </ul>
      </footer>
    </>
  )
}
