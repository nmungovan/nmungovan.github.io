import { type ReactElement } from 'react'
import { Title } from './Components/GridItems'
import { ExperienceEntry } from './Components/ExperienceEntry'
import { educations, workExperiences, organizations } from './Components/ResumeContents'

/**
 *
 * @returns the React resume page of my website
 */
export function Resume (): ReactElement {
  return (
    <div className='grid grid-cols-1 w-full px-4 max-w-3xl mx-auto'>
      <div className='flex items-baseline justify-between'>
        <Title>Work Experience</Title>
        <a className='underline' href='https://drive.google.com/file/d/1ATtG40s0Ws_Qlt6v2tOfI8fCIBRk3cN-/view?usp=drivesdk' target='_blank' rel='noopener noreferrer'>Resume (PDF)</a>
      </div>
      <div className='my-6 ml-2 border-l-2 border-stone-200'>
        {workExperiences.map((exp) => <ExperienceEntry key={`${exp.name}-${exp.startDate.toISOString()}`} exp={exp} />)}
      </div>
      <Title>Education</Title>
      <div className='my-6 ml-2 border-l-2 border-stone-200'>
        {educations.map((exp) => <ExperienceEntry key={exp.name} exp={exp} />)}
      </div>
      <Title>Organizations</Title>
      <div className='my-6 mb-8 ml-2 border-l-2 border-stone-200'>
        {organizations.map((exp) => <ExperienceEntry key={`${exp.name}-${exp.startDate.toISOString()}`} exp={exp} />)}
      </div>
    </div>
  )
}
