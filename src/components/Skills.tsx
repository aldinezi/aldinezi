import { ChevronDown, Code2, Globe, Terminal, PenTool as Tool } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { type SkillCategoryId, skillCategories } from '../data/skills'

const categoryIcons: Record<SkillCategoryId, React.ReactNode> = {
  'languages-frameworks': <Code2 className="w-5 h-5 text-blue-500" />,
  tooling: <Tool className="w-5 h-5 text-green-500" />,
  platforms: <Globe className="w-5 h-5 text-purple-500" />,
  other: <Terminal className="w-5 h-5 text-orange-500" />,
}

const Skills: React.FC = () => {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})

  const toggleCategory = (id: SkillCategoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <section className="mb-8">
      <h2 className="section-title">Skills</h2>

      <div className="space-y-8">
        {skillCategories.map((category) => {
          const skillsListText = category.skills.join(', ')

          return (
            <div key={category.id} className="group">
              <div className="print:hidden">
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between gap-2 mb-3 md:mb-3 md:justify-start"
                >
                  <div className="flex items-center gap-2">
                    {categoryIcons[category.id]}
                    <h3 className="text-lg font-medium text-blue-600 dark:text-blue-400">
                      {category.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 md:hidden ${
                      expandedCategories[category.id] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`skill-list transition-all duration-200 ease-in-out md:block ${
                    expandedCategories[category.id] ? 'block' : 'hidden md:block'
                  }`}
                >
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hidden print:block mb-2">
                <div>{category.title}:</div>
                <div className="text-sm">{skillsListText}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
