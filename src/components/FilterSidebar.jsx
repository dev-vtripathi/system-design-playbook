import { X, Filter } from 'lucide-react'

export default function FilterSidebar({ filters, onFilterChange, onClearFilters }) {
  const { difficulties, categories, tags } = filters

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="sticky top-24 bg-surface-light dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <span className="font-semibold text-slate-800 dark:text-slate-100">Filters</span>
          </div>
          <button
            onClick={onClearFilters}
            className="text-sm text-primary-500 hover:text-primary-600 font-medium"
          >
            Clear all
          </button>
        </div>

        {/* Difficulty Filter */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Difficulty
          </h4>
          <div className="space-y-2">
            {['beginner', 'intermediate', 'advanced'].map((level) => (
              <label key={level} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={difficulties.includes(level)}
                  onChange={() => onFilterChange('difficulties', level)}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-primary-500 focus:ring-primary-500 focus:ring-offset-0"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200 capitalize">
                  {level}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Category
          </h4>
          <div className="space-y-2">
            {['backend', 'fullstack', 'distributed'].map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={categories.includes(cat)}
                  onChange={() => onFilterChange('categories', cat)}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-primary-500 focus:ring-primary-500 focus:ring-offset-0"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200 capitalize">
                  {cat} Systems
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Tags Filter */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Tags
          </h4>
          <div className="flex flex-wrap gap-2">
            {['Database', 'Cache', 'Microservices', 'Real-time', 'Payment', 'Queue'].map((tag) => (
              <button
                key={tag}
                onClick={() => onFilterChange('tags', tag)}
                className={`px-2.5 py-1 text-xs rounded-full transition-colors ${
                  tags.includes(tag)
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Summary */}
        {(difficulties.length > 0 || categories.length > 0 || tags.length > 0) && (
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {difficulties.length + categories.length + tags.length} filter(s) applied
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}