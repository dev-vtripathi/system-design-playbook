import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import SystemCard from '../components/SystemCard'
import { systems, categories } from '../data/systems'
import { ArrowRight, BookOpen, Users, Zap, Award } from 'lucide-react'

export default function Home() {
  const featuredSystems = systems.filter(s => s.featured).slice(0, 6)

  const stats = [
    { icon: BookOpen, value: '8+', label: 'System Designs' },
    { icon: Zap, value: '100+', label: 'Topics Covered' },
    { icon: Users, value: '10K+', label: 'Active Learners' },
    { icon: Award, value: 'Beginner to Advanced', label: 'Learning Path' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-12 bg-surface-light dark:bg-surface-dark border-y border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 mb-3">
                  <stat.icon className="w-6 h-6 text-primary-500" />
                </div>
                <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-3">
              Learn by Level
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Start from beginner-friendly systems and progress to advanced distributed architectures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category, index) => {
              const categorySystems = systems.filter(s =>
                s.difficulty === category.id ||
                (category.id === 'beginner' && s.difficulty === 'beginner') ||
                (category.id === 'intermediate' && s.difficulty === 'intermediate') ||
                (category.id === 'advanced' && s.difficulty === 'advanced')
              )

              const colorGradients = {
                beginner: 'from-emerald-400 to-emerald-600',
                intermediate: 'from-amber-400 to-orange-500',
                advanced: 'from-red-400 to-rose-600',
              }

              return (
                <Link
                  key={category.id}
                  to={`/systems?difficulty=${category.id}`}
                  className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br border border-slate-200 dark:border-slate-700 hover:border-transparent transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${colorGradients[category.id]} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  <div className="relative">
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                      {category.count} system designs to explore
                    </p>
                    <div className="flex items-center text-primary-500 font-medium text-sm group-hover:gap-2 transition-all">
                      <span>Explore systems</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Systems Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-3">
              Featured System Designs
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Explore our most popular system design tutorials, crafted by industry experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {featuredSystems.map((system) => (
              <SystemCard key={system.id} system={system} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/systems"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-colors"
            >
              View All Systems
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-primary-500 to-violet-500 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Master System Design?
            </h2>
            <p className="text-primary-100 mb-6 max-w-xl mx-auto">
              Start your journey with our comprehensive system design tutorials. From basic concepts to advanced architectures.
            </p>
            <Link
              to="/systems"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-medium rounded-xl hover:bg-primary-50 transition-colors"
            >
              Browse All Systems
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}