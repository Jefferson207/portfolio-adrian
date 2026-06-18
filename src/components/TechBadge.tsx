type TechBadgeProps = {
  children: string
  featured?: boolean
  size?: 'sm' | 'md'
}

export function TechBadge({ children, featured = false, size = 'md' }: TechBadgeProps) {
  return (
    <span
      className={`rounded-full border font-semibold ${
        size === 'sm' ? 'px-2.5 py-1 text-[0.7rem]' : 'px-3 py-1.5 text-xs'
      } ${
        featured
          ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100'
          : 'border-white/10 bg-white/[0.06] text-slate-300'
      }`}
    >
      {children}
    </span>
  )
}
