import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import SystemCard from '../components/SystemCard'
import FilterSidebar from '../components/FilterSidebar'
import { systems } from '../data/systems'
import { Search, X, Grid, List } from 'lucide-react'

export default function Systems() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [viewMode, setViewMode] = useState('grid')

  const [filters, setFilters] = useState({
    difficulties: searchParams.get('difficulty') ? [searchParams.get('difficulty')] : [],
    categories: searchParams.get('category') ? [searchParams.get('category')] : [],
    tags: [],
  })

  const filteredSystems = useMemo(() => {
    return systems.filter((system) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = system.title.toLowerCase().includes(query)
        const matchesDescription = system.description.toLowerCase().includes(query)
        const matchesTags = system.tags.some(tag => tag.toLowerCase().includes(query))
        if (!matchesTitle && !matchesDescription && !matchesTags) {
          return false
        }
      }

      // Difficulty filter
      if (filters.difficulties.length > 0 && !filters.difficulties.includes(system.difficulty)) {
        return false
      }

      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(system.category)) {
        return false
      }

      // Tags filter
      if (filters.tags.length > 0 && !filters.tags.some(tag => system.tags.includes(tag))) {
        return false
      }

      return true
    })
  }, [searchQuery, filters])

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      const current = prev[filterType]
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      return { ...prev, [filterType]: updated }
    })
  }

  const handleClearFilters = () => {
    setFilters({
      difficulties: [],
      categories: [],
      tags: [],
    })
    setSearchQuery('')
    setSearchParams({})
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            System Designs
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Explore {systems.length} system design tutorials across all difficulty levels
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and View Toggle */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search systems..."
                  className="w-full pl-12 pr-10 py-3 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6 text-sm text-slate-600 dark:text-slate-400">
              {filteredSystems.length} system{filteredSystems.length !== 1 ? 's' : ''} found
              {searchQuery && (
                <span>
                  {' '}for "<span className="font-medium text-slate-800 dark:text-slate-200">{searchQuery}</span>"
                </span>
              )}
            </div>

            {/* Systems Grid */}
            {filteredSystems.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1'
              } stagger-children`}>
                {filteredSystems.map((system) => (
                  <SystemCard key={system.id} system={system} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
                  No systems found
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Try adjusting your search or filters
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-4 py-2 text-primary-500 font-medium hover:text-primary-600"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}