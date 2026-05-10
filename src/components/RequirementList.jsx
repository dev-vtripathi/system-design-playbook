import { CheckCircle, XCircle, FileText } from 'lucide-react'

export default function RequirementList({ title, requirements, type = 'functional' }) {
  const iconMap = {
    functional: CheckCircle,
    nonFunctional: XCircle,
  }

  const colorMap = {
    functional: {
      icon: 'text-emerald-500',
      bg: 'bg-emerald-100 dark:bg-emerald-900/20',
    },
    nonFunctional: {
      icon: 'text-violet-500',
      bg: 'bg-violet-100 dark:bg-violet-900/20',
    },
  }

  const Icon = iconMap[type] || CheckCircle
  const colors = colorMap[type] || colorMap.functional

  return (
    <div className="my-6">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
        <div className={`p-1.5 rounded-lg ${colors.bg}`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
        {title}
      </h3>
      <ul className="space-y-3">
        {requirements.map((req, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className={`mt-1 w-1.5 h-1.5 rounded-full ${colors.bg.replace('/20', '')} bg-current ${colors.icon}`} />
            <span className="text-slate-600 dark:text-slate-400">{req}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}