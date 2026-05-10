import { Check, X } from 'lucide-react'

export default function ComparisonTable({ comparisons }) {
  return (
    <div className="my-6 space-y-6">
      {comparisons.map((comparison, index) => (
        <div key={index} className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {comparison.title}
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {comparison.option1}
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {comparison.option2}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {comparison.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3">
                    {typeof row.value1 === 'boolean' ? (
                      row.value1 ? (
                        <Check className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-400" />
                      )
                    ) : (
                      <span className="text-sm text-slate-700 dark:text-slate-300">{row.value1}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {typeof row.value2 === 'boolean' ? (
                      row.value2 ? (
                        <Check className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-400" />
                      )
                    ) : (
                      <span className="text-sm text-slate-700 dark:text-slate-300">{row.value2}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}