import { ArrowRight, Database, Server, Globe, Cpu, HardDrive, Activity } from 'lucide-react'

export default function ArchitectureDiagram({ architecture }) {
  const { components, flow } = architecture

  const getIcon = (type) => {
    const iconMap = {
      'Client': Globe,
      'Load Balancer': Activity,
      'Gateway': Globe,
      'Application': Server,
      'Microservice': Server,
      'Cache': HardDrive,
      'Database': Database,
      'Storage': HardDrive,
      'Message Queue': Activity,
      'Real-time': Cpu,
      'ML Service': Cpu,
      'External': Globe,
      'Producer': Server,
      'Consumer': Server,
      'Content Delivery': Globe,
    }
    return iconMap[type] || Server
  }

  const nodeColors = {
    'Client': 'bg-blue-500',
    'Load Balancer': 'bg-emerald-500',
    'Gateway': 'bg-violet-500',
    'Application': 'bg-primary-500',
    'Microservice': 'bg-cyan-500',
    'Cache': 'bg-orange-500',
    'Database': 'bg-pink-500',
    'Storage': 'bg-amber-500',
    'Message Queue': 'bg-rose-500',
    'Real-time': 'bg-purple-500',
    'ML Service': 'bg-indigo-500',
    'External': 'bg-slate-500',
    'Producer': 'bg-teal-500',
    'Consumer': 'bg-lime-500',
    'Content Delivery': 'bg-sky-500',
  }

  return (
    <div className="my-8">
      {/* Flow Label */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Data Flow:</span>
        <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{flow}</span>
      </div>

      {/* Architecture Diagram */}
      <div className="overflow-x-auto pb-4">
        <div className="flex flex-wrap items-center gap-2 min-w-max">
          {components.map((component, index) => {
            const Icon = getIcon(component.type)
            const colorClass = nodeColors[component.type] || 'bg-primary-500'

            return (
              <div key={component.name} className="flex items-center">
                {/* Node */}
                <div className="group relative">
                  <div className="architecture-node flex flex-col items-center p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all min-w-[140px]">
                    <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center mb-2`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 text-center">
                      {component.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 text-center mt-1">
                      {component.type}
                    </span>
                  </div>

                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-800 dark:bg-slate-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                    {component.description}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800 dark:border-t-slate-700" />
                  </div>
                </div>

                {/* Arrow */}
                {index < components.length - 1 && (
                  <div className="flex items-center px-2">
                    <ArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500" />
          <span className="text-slate-600 dark:text-slate-400">Client</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-emerald-500" />
          <span className="text-slate-600 dark:text-slate-400">Load Balancer</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-primary-500" />
          <span className="text-slate-600 dark:text-slate-400">Service</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500" />
          <span className="text-slate-600 dark:text-slate-400">Cache</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-pink-500" />
          <span className="text-slate-600 dark:text-slate-400">Database</span>
        </div>
      </div>
    </div>
  )
}