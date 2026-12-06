import { type ReactElement } from 'react'
import { SectionTitle, Title } from './Components/GridItems'
import { PageContainer } from './Components/PageContainer'
import { ExperienceEntry } from './Components/ExperienceEntry'
import { educations, workExperiences, organizations } from './Components/ResumeContents'

/**
 *
 * @returns the React resume page of my website
 */
export function Resume (): ReactElement {
  return (
    <PageContainer narrow className='py-6'>
      <div className='flex items-baseline justify-between mb-6'>
        <Title>Resume</Title>
        <a className='underline' href='https://drive.google.com/file/d/1ATtG40s0Ws_Qlt6v2tOfI8fCIBRk3cN-/view?usp=drivesdk' target='_blank' rel='noopener noreferrer'>Resume (PDF)</a>
      </div>
      <SectionTitle>Work Experience</SectionTitle>
      <div className='my-6 ml-2 border-l-2 border-stone-200'>
        {workExperiences.map((exp) => <ExperienceEntry key={`${exp.name}-${exp.startDate.toISOString()}`} exp={exp} />)}
      </div>
      <SectionTitle>Education</SectionTitle>
      <div className='my-6 ml-2 border-l-2 border-stone-200'>
        {educations.map((exp) => <ExperienceEntry key={exp.name} exp={exp} />)}
      </div>
      <SectionTitle>Organizations</SectionTitle>
      <div className='my-6 mb-8 ml-2 border-l-2 border-stone-200'>
        {organizations.map((exp) => <ExperienceEntry key={`${exp.name}-${exp.startDate.toISOString()}`} exp={exp} />)}
      </div>
    </PageContainer>
  )
}
