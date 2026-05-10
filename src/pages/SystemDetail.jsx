import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import DifficultyBadge from '../components/DifficultyBadge'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import RequirementList from '../components/RequirementList'
import ComparisonTable from '../components/ComparisonTable'
import InterviewTips from '../components/InterviewTips'
import { systems } from '../data/systems'
import { ArrowLeft, Clock, Tag, Menu, X } from 'lucide-react'

export default function SystemDetail() {
  const { id } = useParams()
  const system = systems.find(s => s.id === id)
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!system) return
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      sections.forEach(section => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section.id)
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [system])

  if (!system) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            System not found
          </h1>
          <Link to="/systems" className="text-primary-500 hover:text-primary-600">
            Back to systems
          </Link>
        </div>
      </div>
    )
  }

  const { content } = system

  const sections = [
    { id: 'problem', label: 'Problem Statement' },
    { id: 'requirements', label: 'Requirements' },
    { id: 'capacity', label: 'Capacity Estimation' },
    { id: 'architecture', label: 'High-Level Architecture' },
    { id: 'database', label: 'Database Design' },
    { id: 'api', label: 'API Design' },
    { id: 'caching', label: 'Caching Strategy' },
    { id: 'scalability', label: 'Scalability' },
    { id: 'security', label: 'Security' },
    { id: 'interview', label: 'Interview Tips' },
  ]

  const comparisons = [
    {
      title: 'SQL vs NoSQL for URL Storage',
      option1: 'SQL (PostgreSQL)',
      option2: 'NoSQL (DynamoDB)',
      rows: [
        { feature: 'Write throughput', value1: '10K/s', value2: '100K/s' },
        { feature: 'Query flexibility', value1: true, value2: false },
        { feature: 'Auto-scaling', value1: false, value2: true },
        { feature: 'Cost for high volume', value2: true, value1: false },
      ],
    },
    {
      title: 'Application vs Database Caching',
      option1: 'Redis (App Layer)',
      option2: 'DB Query Cache',
      rows: [
        { feature: 'Latency', value1: '<1ms', value2: '5-10ms' },
        { feature: 'Flexibility', value1: true, value2: false },
        { feature: 'Cache hit rate', value1: '80%', value2: '30%' },
        { feature: 'Implementation', value2: true, value1: true },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-700 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/systems"
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Systems</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-40">
              {/* System Info Card */}
              <div className="mb-6 p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                <div className="text-5xl mb-4">{system.icon}</div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                  {system.title}
                </h1>
                <div className="flex items-center gap-3 mb-4">
                  <DifficultyBadge difficulty={system.difficulty} size="large" />
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {system.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                  <Clock className="w-4 h-4" />
                  {system.readingTime} read
                </div>
                <div className="flex flex-wrap gap-2">
                  {system.tags.map(tag => (
                    <span key={tag} className="tag text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Section Navigation */}
              <nav className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
                  On This Page
                </h3>
                <ul className="space-y-1">
                  {sections.map(section => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === section.id
                            ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden fixed inset-0 z-50 bg-surface-light dark:bg-surface-dark p-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                  Navigation
                </h2>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-slate-600" />
                </button>
              </div>
              <nav className="space-y-2">
                {sections.map(section => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {section.label}
                  </a>
                ))}
              </nav>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Problem Statement */}
            <section id="problem" className="mb-12 section-animate">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                Problem Statement
              </h2>
              <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {content.problemStatement}
                </p>
              </div>
            </section>

            {/* Requirements */}
            <section id="requirements" className="mb-12 section-animate">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                Requirements
              </h2>
              <RequirementList
                title="Functional Requirements"
                requirements={content.functionalRequirements}
                type="functional"
              />
              <RequirementList
                title="Non-Functional Requirements"
                requirements={content.nonFunctionalRequirements}
                type="nonFunctional"
              />
            </section>

            {/* Capacity Estimation */}
            {content.capacityEstimation && (
              <section id="capacity" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Capacity Estimation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(content.capacityEstimation).map(([key, value]) => (
                    <div
                      key={key}
                      className="p-5 rounded-xl bg-gradient-to-br from-primary-50 to-violet-50 dark:from-primary-900/20 dark:to-violet-900/20 border border-primary-100 dark:border-primary-800/30"
                    >
                      <h4 className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase mb-2">
                        {key}
                      </h4>
                      <p className="text-slate-800 dark:text-slate-100 font-medium">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* High-Level Architecture */}
            <section id="architecture" className="mb-12 section-animate">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                High-Level Architecture
              </h2>
              <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                <ArchitectureDiagram architecture={content.highLevelArchitecture} />
              </div>
            </section>

            {/* Database Design */}
            {content.databaseDesign && (
              <section id="database" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Database Design
                </h2>
                <div className="space-y-4">
                  <div className="p-5 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
                      Schema Design
                    </h4>
                    <div className="space-y-3">
                      {content.databaseDesign.schema?.map((table, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                        >
                          <code className="text-sm text-slate-700 dark:text-slate-300">
                            <span className="text-primary-500">CREATE TABLE</span> {table.table} (
                            <br />
                            <span className="pl-4">{table.columns}</span>
                            <br />
                          );
                        </code>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* API Design */}
            {content.apiDesign && (
              <section id="api" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  API Design
                </h2>
                <div className="space-y-3">
                  {content.apiDesign.endpoints?.map((endpoint, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-2 py-1 text-xs font-bold rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                          {endpoint.method}
                        </span>
                        <code className="text-sm text-slate-800 dark:text-slate-100">
                          {endpoint.path}
                        </code>
                      </div>
                      {endpoint.description && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                          {endpoint.description}
                        </p>
                      )}
                      {endpoint.body && (
                        <div className="text-sm">
                          <span className="text-slate-500 dark:text-slate-400">Request: </span>
                          <code className="text-violet-600 dark:text-violet-400">
                            {endpoint.body}
                          </code>
                        </div>
                      )}
                      {endpoint.response && (
                        <div className="text-sm">
                          <span className="text-slate-500 dark:text-slate-400">Response: </span>
                          <code className="text-emerald-600 dark:text-emerald-400">
                            {endpoint.response}
                          </code>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Caching Strategy */}
            {content.cachingStrategy && (
              <section id="caching" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Caching Strategy
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(content.cachingStrategy).map(([key, value]) => (
                    <div
                      key={key}
                      className="p-5 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700"
                    >
                      <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </h4>
                      <p className="text-slate-800 dark:text-slate-100 font-medium">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Scalability */}
            {content.scalabilityApproach && (
              <section id="scalability" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Scalability Approach
                </h2>
                <div className="space-y-3">
                  {content.scalabilityApproach.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700"
                    >
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Security */}
            {content.security && (
              <section id="security" className="mb-12 section-animate">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Security Considerations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.security.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700"
                    >
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-slate-700 dark:text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Comparison Tables */}
            <section id="comparisons" className="mb-12 section-animate">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                Design Comparisons
              </h2>
              <ComparisonTable comparisons={comparisons} />
            </section>

            {/* Interview Tips */}
            <section id="interview" className="mb-12 section-animate">
              <InterviewTips points={content.interviewTalkingPoints} />
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}