import { type ReactElement } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from './Components/ResumeContents'
import { formatDate } from './Components/formatDate'
import { ModalDates, ModalDesc, ModalSubtitle, ModalTitle } from './Components/ModalComponents'
import { Tag, TagList } from './Components/Tag'
import { Title } from './Components/GridItems'
import { PageContainer } from './Components/PageContainer'

export function ProjectDetail (): ReactElement {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (project === undefined) {
    return (
      <PageContainer className='pt-12'>
        <Title>Project not found</Title>
        <Link to='/projects' className='underline'>Back to projects</Link>
      </PageContainer>
    )
  }

  return (
    <PageContainer narrow className='py-6'>
      <Link to='/projects' className='underline'>&larr; All projects</Link>
      <ModalTitle>{project.name}</ModalTitle>
      <ModalSubtitle>{project.associatedWith}</ModalSubtitle>
      <ModalDates>{formatDate(project.startDate, project.endDate)}</ModalDates>
      {project.tech != null && (
        <TagList label='Technologies' className='pt-3'>
          {project.tech.map((t) => <Tag key={t}>{t}</Tag>)}
        </TagList>
      )}
      <ModalDesc>{project.description}</ModalDesc>
      {project.photos != null && (
        <ul className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4' aria-label='Photos'>
          {project.photos.map((p) => (
            <li key={p.src}>
              <a href={p.src} target='_blank' rel='noopener noreferrer'><img src={p.src} alt={p.alt} loading='lazy' className='w-full h-auto' /></a>
            </li>
          ))}
        </ul>
      )}
      {project.links != null && (
        <ul className='pt-3'>
          {project.links.map((l) => <li key={l.url}><a className='underline' href={l.url} target='_blank' rel='noopener noreferrer'>{l.label}</a></li>)}
        </ul>
      )}
    </PageContainer>
  )
}
