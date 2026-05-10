import { Leaf, Zap, Flame } from 'lucide-react'

export default function DifficultyBadge({ difficulty, size = 'default' }) {
  const config = {
    beginner: {
      icon: Leaf,
      label: 'Beginner',
      className: 'difficulty-beginner',
    },
    intermediate: {
      icon: Zap,
      label: 'Intermediate',
      className: 'difficulty-intermediate',
    },
    advanced: {
      icon: Flame,
      label: 'Advanced',
      className: 'difficulty-advanced',
    },
  }

  const { icon: Icon, label, className } = config[difficulty] || config.beginner

  const sizeClasses = {
    small: 'text-xs px-2 py-0.5',
    default: 'text-xs px-2.5 py-1',
    large: 'text-sm px-3 py-1.5',
  }

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${className} ${sizeClasses[size]}`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  )
}