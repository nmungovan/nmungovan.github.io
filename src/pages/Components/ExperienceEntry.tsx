import { type ReactElement } from 'react'
import { type Experience } from './ResumeContents'
import { formatDate } from './formatDate'
import { Tag, TagList } from './Tag'

// descriptions are written one point per line; a first line without a trailing
// period (e.g. "Employee Cloud, Payroll Product Group") is treated as a heading
function Description ({ text }: { text: string }): ReactElement {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l !== '')
  if (lines.length <= 1) return (<p className='pt-3'>{text}</p>)
  const hasHeading = !lines[0].endsWith('.')
  const bullets = hasHeading ? lines.slice(1) : lines
  return (
    <>
      {hasHeading && <p className='pt-3 font-medium'>{lines[0]}</p>}
      <ul className='list-disc marker:text-stone-400 pl-5 pt-2 space-y-1.5'>
        {bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
    </>
  )
}

// "Systems (CS 4530)" -> a non-breaking space inside the code so it never wraps as "(CS" / "4530)"
function keepCodeTogether (course: string): string {
  return course.replace(/\((\w+) (\d+)\)$/, '($1\u00a0$2)')
}

export function ExperienceEntry ({ exp }: { exp: Experience }): ReactElement {
  const hasDates = 'startDate' in exp
  const current = hasDates && exp.endDate == null

  return (
    <article className='relative pl-8 pb-10 text-left'>
      <span aria-hidden='true' className={`absolute -left-[7px] top-2 h-3 w-3 rounded-full ring-4 ring-white ${current ? 'bg-stone-800' : 'bg-stone-400'}`} />
      <div className='flex flex-wrap items-baseline justify-between gap-x-4'>
        <h3 className='font-semibold text-lg'>{exp.name}</h3>
        {hasDates && <span className='text-sm font-medium text-stone-500 whitespace-nowrap'>{formatDate(exp.startDate, exp.endDate)}</span>}
      </div>
      {exp.position != null && <p className='mt-2 inline-block bg-stone-800 text-slate-50 text-sm px-3 py-1'>{exp.position}</p>}
      <p className='text-sm text-stone-500 pt-2'>{exp.location}</p>
      {exp.description != null && <Description text={exp.description} />}
      {'coursework' in exp && exp.coursework != null && (
        <TagList label='Relevant coursework' className='pt-4'>
          {exp.coursework.map((c) => <Tag key={c} variant='light'>{keepCodeTogether(c)}</Tag>)}
        </TagList>
      )}
    </article>
  )
}
