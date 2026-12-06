import { type ReactElement } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from './Components/ResumeContents'
import { formatDate } from './Components/ExperienceModal'
import { ModalDates, ModalDesc, ModalSubtitle, ModalTitle } from './Components/ModalComponents'
import { Tag, TagList } from './Components/Tag'

export function ProjectDetail (): ReactElement {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (project === undefined) {
    return (
      <div className='w-full px-4 md:w-3/4 mx-auto py-6'>
        <h1 className='font-bold text-xl'>Project not found</h1>
        <Link to='/projects' className='underline'>Back to projects</Link>
      </div>
    )
  }

  return (
    <div className='w-full px-4 md:w-3/4 max-w-3xl mx-auto py-6'>
      <Link to='/projects' className='underline px-5'>&larr; All projects</Link>
      <ModalTitle>{project.name}</ModalTitle>
      <ModalSubtitle>{project.associatedWith}</ModalSubtitle>
      <ModalDates>{formatDate(project.startDate, project.endDate)}</ModalDates>
      {project.tech != null && (
        <TagList label='Technologies' className='px-5 pt-3'>
          {project.tech.map((t) => <Tag key={t}>{t}</Tag>)}
        </TagList>
      )}
      <ModalDesc>{project.description}</ModalDesc>
      {project.photos != null && (
        <ul className='grid grid-cols-1 sm:grid-cols-2 gap-4 px-5 pt-4' aria-label='Photos'>
          {project.photos.map((p) => (
            <li key={p.src}>
              <a href={p.src} target='_blank' rel='noreferrer'><img src={p.src} alt={p.alt} loading='lazy' className='w-full h-auto' /></a>
            </li>
          ))}
        </ul>
      )}
      {project.links != null && (
        <ul className='px-5 pt-3'>
          {project.links.map((l) => <li key={l.url}><a className='underline' href={l.url}>{l.label}</a></li>)}
        </ul>
      )}
    </div>
  )
}
