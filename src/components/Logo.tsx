import sfcLogo from '../assets/SFCLogo.jpeg'

export default function Logo({ className }: { className?: string }) {
  return (
    <img
      src={sfcLogo}
      alt=""
      aria-hidden="true"
      className={className}
      style={{ objectFit: 'cover', display: 'block' }}
    />
  )
}