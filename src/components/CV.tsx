import type React from 'react'
import { profile } from '../data/profile'
import Header from './Header'
import MainContent from './MainContent'

const CV: React.FC = () => {
  return (
    <div className="cv-enter max-w-6xl mx-auto p-4 sm:p-6 md:p-8 font-sans print:p-0 print:m-0">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden print:shadow-none print:rounded-none print:border-none">
        <Header />
        <MainContent />
      </div>
      <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6 print:hidden">
        <nav
          className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1"
          aria-label="CV resources"
        >
          <a className="underline" href={`${import.meta.env.BASE_URL}case-studies/`}>
            Engineering case studies
          </a>
          <a className="underline" href={`${import.meta.env.BASE_URL}resume.md`}>
            CV as Markdown
          </a>
          <a className="underline" href={`${import.meta.env.BASE_URL}resume.json`}>
            CV as JSON
          </a>
        </nav>
        &copy; {__CV_YEAR__} {profile.name} - All Rights Reserved
      </footer>
    </div>
  )
}

export default CV
