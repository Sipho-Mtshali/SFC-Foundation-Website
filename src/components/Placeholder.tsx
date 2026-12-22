import type { CSSProperties } from 'react'
import { ImageIcon } from 'lucide-react'

type Props = {
  label: string
  light?: boolean
  className?: string
  style?: CSSProperties
}

export default function Placeholder({
  label,
  light = false,
  className = '',
  style,
}: Props) {
  return (
    <div className={`ph ${light ? 'ph--light' : ''} ${className}`} style={style}>
      <span className="ph__label">
        <ImageIcon size={14} />
        {label}
      </span>
    </div>
  )
}