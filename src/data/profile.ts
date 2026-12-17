import { experience } from './experience.ts'

export const siteUrl = 'https://aldinezi.github.io/aldinezi/'
export const currentRole = experience.find((role) => role.period?.end === null)
export const profile = {
  name: 'Aldin Nezirić',
  profession: currentRole?.title ?? 'Software Engineer',
  leadership: 'Team Lead',
  careerStart: 2015,
}
export const headline = `${profile.profession} | ${profile.leadership}`
