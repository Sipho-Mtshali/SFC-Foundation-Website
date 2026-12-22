import { Code, Cpu, Globe, Home, Monitor, Users } from 'lucide-react'

const MAP = {
  monitor: Monitor,
  cpu: Cpu,
  code: Code,
  users: Users,
  home: Home,
  globe: Globe,
} as const

type Props = {
  name: keyof typeof MAP
  size?: number
}

export default function ProgrammeIcon({ name, size = 21 }: Props) {
  const Icon = MAP[name]
  return <Icon size={size} />
}