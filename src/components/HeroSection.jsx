import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { Search, ArrowRight, Sparkles } from 'lucide-react'
import { systems, categories } from '../data/systems'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/systems?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const popularSearches = ['URL Shortener', 'Chat App', 'Food Delivery', 'Video Streaming']

  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 via-transparent to-transparent dark:from-primary-900/10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary-200/30 to-violet-200/30 dark:from-primary-800/10 dark:to-violet-800/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-cyan-200/20 to-blue-200/20 dark:from-cyan-800/10 dark:to-blue-800/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Badge */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100/80 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Learn System Design Step by Step
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 animate-slide-up">
            <span className="gradient-text">Master System Design</span>
            <br />
            <span className="text-slate-800 dark:text-slate-100">Through Real-World Architectures</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Learn how to design scalable systems from industry experts. From URL shorteners to video streaming platforms - master the art of system architecture.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
              <div className="relative flex items-center bg-surface-light dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
                <Search className="w-5 h-5 text-slate-400 ml-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search systems like URL Shortener, Chat App..."
                  className="flex-1 px-4 py-4 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
                />
                <button
                  type="submit"
                  className="m-2 px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-colors flex items-center gap-2"
                >
                  Search
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          {/* Popular Searches */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Popular searches:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => navigate(`/systems?q=${encodeURIComponent(search)}`)}
                  className="px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.id}
              to={`/systems?category=${category.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-surface-dark/80 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md transition-all"
            >
              <span className="text-lg">{category.icon}</span>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {category.name}
              </span>
              <span className="text-xs text-slate-400">({category.count})</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}