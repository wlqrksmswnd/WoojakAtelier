import { LOGOS } from '../data/logos'

const TOOLS = [
  { name: 'TypeScript', path: LOGOS.typescript },
  { name: 'JavaScript', path: LOGOS.javascript },
  { name: 'Python', path: LOGOS.python },
  { name: 'C', path: LOGOS.c },
  { name: 'React', path: LOGOS.react },
  { name: 'Next.js', path: LOGOS.nextjs },
  { name: 'HTML / CSS', path: LOGOS.html },
  { name: 'Tailwind CSS', path: LOGOS.tailwind },
  { name: 'Electron', path: LOGOS.electron },
  { name: 'Supabase', path: LOGOS.supabase },
  { name: 'SQL', path: LOGOS.sql },
  { name: 'Git / GitHub', path: LOGOS.github },
]

export default function TechStack() {
  return (
    <ul className="tools">
      {TOOLS.map(({ name, path }) => (
        <li key={name}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
          <b>{name}</b>
        </li>
      ))}
    </ul>
  )
}
