interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'
}

const sizes = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
  xl: 'h-20 sm:h-24',
  hero: 'h-28 sm:h-36 md:h-44 lg:h-52',
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  return (
    <img
      src="/storyframe-logo.png"
      alt="StoryFrame"
      className={`${sizes[size]} w-auto object-contain ${className}`}
    />
  )
}
