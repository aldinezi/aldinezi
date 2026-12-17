import type React from 'react'

import { type EmploymentPeriod, experience, type YearMonth } from '../data/experience'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const formatYearMonth = ({ year, month }: YearMonth) => `${MONTHS[month - 1]} ${year}`

const formatPeriod = ({ start, end }: EmploymentPeriod) =>
  `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : 'Present'}`

const Experience: React.FC = () => {
  return (
    <section className="mb-8">
      <h2 className="section-title">Experience</h2>

      <div className="space-y-8">
        {experience.map((job) => (
          <article key={job.id} className="group">
            <div className="flex flex-col sm:flex-row justify-between mb-2">
              <h3 className="job-title">
                {job.title} {job.company && `— ${job.company}`}
                {job.client && ` / ${job.client}`}
              </h3>
              {job.period && <span className="job-period">{formatPeriod(job.period)}</span>}
            </div>

            {job.location && <div className="job-location">{job.location}</div>}

            <ul className="job-description">
              {job.responsibilities.map((responsibility) => (
                <li key={responsibility} className="leading-relaxed">
                  {responsibility}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
