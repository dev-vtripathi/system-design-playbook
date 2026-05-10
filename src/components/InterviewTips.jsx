import { useState } from 'react'
import { MessageSquare, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react'

export default function InterviewTips({ points }) {
  const [expanded, setExpanded] = useState({})

  const toggle = (index) => {
    setExpanded(prev => ({ ...prev, [index]: !prev[index] }))
  }

  const steps = [
    'Clarify requirements and scope',
    'Identify scale and constraints',
    'Design high-level architecture',
    'Choose and justify database',
    'Add caching layer',
    'Add message queue if needed',
    'Discuss scalability approaches',
    'Handle failure scenarios',
    'Summarize trade-offs'
  ]

  return (
    <div className="my-8 p-6 rounded-2xl bg-gradient-to-br from-primary-50/50 to-violet-50/50 dark:from-primary-900/20 dark:to-violet-900/20 border border-primary-200/50 dark:border-primary-800/30">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
          <MessageSquare className="w-5 h-5 text-primary-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          Interview Answer Format
        </h3>
      </div>

      {/* Steps Overview */}
      <div className="mb-6">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Follow this structured approach when answering system design questions in interviews:
        </p>
        <div className="flex flex-wrap gap-2">
          {steps.map((step, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-surface-light dark:bg-surface-dark rounded-full text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
            >
              <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center text-xs">
                {index + 1}
              </span>
              {step}
            </span>
          ))}
        </div>
      </div>

      {/* Talking Points */}
      <div>
        <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          Key Talking Points for {points[0]?.split(' ')[0] || 'this system'}
        </h4>
        <div className="space-y-2">
          {points.map((point, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 text-left">
                  {point}
                </span>
                {expanded[index] ? (
                  <ChevronUp className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              {expanded[index] && (
                <div className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-400">
                  Be prepared to explain the rationale, trade-offs, and alternatives for this design decision.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}