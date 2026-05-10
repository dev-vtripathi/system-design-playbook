import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import DifficultyBadge from './DifficultyBadge'

export default function SystemCard({ system }) {
  const colorClasses = {
    blue: 'from-blue-500/10 to-blue-600/5 border-blue-200/50 dark:border-blue-800/30 hover:border-blue-300 dark:hover:border-blue-700',
    orange: 'from-orange-500/10 to-orange-600/5 border-orange-200/50 dark:border-orange-800/30 hover:border-orange-300 dark:hover:border-orange-700',
    violet: 'from-violet-500/10 to-violet-600/5 border-violet-200/50 dark:border-violet-800/30 hover:border-violet-300 dark:hover:border-violet-700',
    green: 'from-green-500/10 to-green-600/5 border-green-200/50 dark:border-green-800/30 hover:border-green-300 dark:hover:border-green-700',
    red: 'from-red-500/10 to-red-600/5 border-red-200/50 dark:border-red-800/30 hover:border-red-300 dark:hover:border-red-700',
    amber: 'from-amber-500/10 to-amber-600/5 border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700',
    cyan: 'from-cyan-500/10 to-cyan-600/5 border-cyan-200/50 dark:border-cyan-800/30 hover:border-cyan-300 dark:hover:border-cyan-700',
    pink: 'from-pink-500/10 to-pink-600/5 border-pink-200/50 dark:border-pink-800/30 hover:border-pink-300 dark:hover:border-pink-700',
  }

  return (
    <Link
      to={`/systems/${system.id}`}
      className={`group block p-6 rounded-2xl bg-gradient-to-br ${colorClasses[system.color] || colorClasses.blue} border transition-all duration-300 card-hover`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{system.icon}</span>
          <div>
            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {system.title}
            </h3>
            <DifficultyBadge difficulty={system.difficulty} />
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
        {system.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {system.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="tag"
          >
            {tag}
          </span>
        ))}
        {system.tags.length > 3 && (
          <span className="tag bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            +{system.tags.length - 3}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
          <Clock className="w-4 h-4" />
          <span>{system.readingTime}</span>
        </div>
        <div className="flex items-center gap-1 text-primary-500 font-medium text-sm group-hover:gap-2 transition-all">
          <span>View Design</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}