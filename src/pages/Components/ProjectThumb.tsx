import { type ReactElement } from 'react'
import CodeIcon from '@mui/icons-material/Code'
import { type Project } from './ResumeContents'

/** Card image for a project: its first photo, or a placeholder icon when it has none. */
export function ProjectThumb ({ project }: { project: Project }): ReactElement {
  const photo = project.photos?.[0]
  if (photo != null) {
    return <img src={photo.src} alt='' loading='lazy' className='w-full aspect-[4/3] object-cover mb-4' />
  }
  return (
    <div aria-hidden='true' className='w-full aspect-[4/3] mb-4 flex items-center justify-center bg-stone-700 text-stone-500'>
      <CodeIcon sx={{ fontSize: 72 }} />
    </div>
  )
}
