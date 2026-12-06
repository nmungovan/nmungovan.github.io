import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { educations, interests, projects, skillGroups, workExperiences } from './pages/Components/ResumeContents'

function renderAt (path: string): void {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  )
}

describe('App', () => {
  it('renders the landing page at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Nolan Mungovan' })).toBeInTheDocument()
  })

  it('shows current role and featured projects on the landing page', () => {
    renderAt('/')
    const current = workExperiences.find((w) => w.endDate == null)
    expect(screen.getByText(new RegExp(`Currently ${current?.position ?? ''}`))).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View resume' })).toHaveAttribute('href', '/#/resume')
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/#/projects')
    expect(screen.getByRole('heading', { name: 'Featured projects' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Progressive Meshing/ })).toHaveAttribute('href', '/projects/progressive-meshing')
  })

  it('shows interests and skills on the landing page', () => {
    renderAt('/')
    for (const { title } of interests) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument()
    // the marquee renders a second, aria-hidden copy for a seamless loop
    expect(screen.getAllByText(skillGroups[0].skills[0])).toHaveLength(2)
  })

  it('keeps the nav bar pinned to the top of the page', () => {
    renderAt('/projects')
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/#/')
    expect(within(header).getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/#/resume')
    expect(header).toHaveClass('sticky', 'top-0')
  })

  it('marks the current page in the nav bar', () => {
    renderAt('/projects/nope')
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
    expect(within(header).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
    expect(within(header).getByRole('link', { name: 'Resume' })).not.toHaveAttribute('aria-current')
  })

  it('opens external project links in a new tab', () => {
    const withLinks = projects.find((p) => p.links != null && p.links.length > 0)
    renderAt(`/projects/${withLinks?.slug ?? ''}`)
    const link = screen.getByRole('link', { name: withLinks?.links?.[0].label ?? '' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders footer links on every page', () => {
    renderAt('/projects')
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/nolan-mungovan/')
    expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/nmungovan')
    expect(within(footer).getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/#/resume')
    expect(within(footer).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#/projects')
  })

  it('renders the resume sections at /resume', () => {
    renderAt('/resume')
    for (const title of ['Work Experience', 'Education', 'Organizations']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
  })

  it('links to the resume PDF on the resume page', () => {
    renderAt('/resume')
    expect(screen.getByRole('link', { name: 'Resume (PDF)' })).toHaveAttribute('href', 'https://drive.google.com/file/d/1ATtG40s0Ws_Qlt6v2tOfI8fCIBRk3cN-/view?usp=drivesdk')
  })

  it('shows every resume entry in full without needing a click', () => {
    renderAt('/resume')
    // pick from the data so content edits don't break the test
    const entry = workExperiences.find((w) => w.description != null && workExperiences.filter((x) => x.name === w.name).length === 1) ?? workExperiences[0]
    const { name, position } = entry
    expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    expect(screen.getAllByText(position).length).toBeGreaterThan(0)
    expect(screen.getByText((entry.description ?? '').split('\n')[0].trim())).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'close' })).not.toBeInTheDocument()
  })

  it('shows relevant coursework as tags on the education entry', () => {
    renderAt('/resume')
    const withCoursework = educations.find((e) => e.coursework != null)
    expect(withCoursework?.coursework).toBeDefined()
    const list = screen.getByRole('list', { name: 'Relevant coursework' })
    const tags = within(list).getAllByRole('listitem')
    expect(tags).toHaveLength(withCoursework?.coursework?.length ?? -1)
    expect(within(list).getByText(withCoursework?.coursework?.[0] ?? '')).toBeInTheDocument()
  })

  it('lists projects and renders a project detail page', () => {
    renderAt('/projects')
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: new RegExp(projects[0].name) }).length).toBeGreaterThan(0)
  })

  it('renders a project at /projects/:slug and a fallback for unknown slugs', () => {
    renderAt(`/projects/${projects[0].slug}`)
    expect(screen.getByRole('heading', { name: projects[0].name })).toBeInTheDocument()
  })

  it('shows not-found for an unknown project slug', () => {
    renderAt('/projects/nope')
    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeInTheDocument()
  })

  it('shows a not-found page for unknown routes', () => {
    renderAt('/nope')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to home' })).toBeInTheDocument()
  })

  it('shows a contact section on the landing page', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
    const section = screen.getByRole('heading', { name: 'Contact' }).closest('section') as HTMLElement
    expect(within(section).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/nolan-mungovan/')
    expect(within(section).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/nmungovan')
  })
})
