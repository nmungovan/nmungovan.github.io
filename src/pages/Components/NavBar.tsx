import { type ReactElement } from 'react'
import { useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', href: '/#/', match: (path: string) => path === '/' },
  { label: 'Resume', href: '/#/resume', match: (path: string) => path === '/resume' },
  { label: 'Projects', href: '/#/projects', match: (path: string) => path === '/projects' || path.startsWith('/projects/') }
]

export const NavBar = (): ReactElement => {
  const { pathname } = useLocation()

  return (
    <header className='sticky top-0 z-10 bg-white'>
      <nav className='mx-auto max-w-5xl px-4'>
        <ul className='flex gap-10 py-5'>
          {links.map(({ label, href, match }) => {
            const active = match(pathname)
            return (
              <li key={label}>
                <a
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'font-semibold underline underline-offset-8 decoration-2' : undefined}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <hr />
    </header>
  )
}
