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
          ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-300/10 dark:text-cyan-100'
          : 'border-slate-200 bg-white/80 text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300'
      }`}
    >
      {children}
    </span>
  )
}
