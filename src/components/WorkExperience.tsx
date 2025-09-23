'use client'

import timelineData from '@/data/timeline.json'
import { sortTimelineEntries, filterTimelineEntries, type TimelineEntry } from '@/utils/timeline'

// Type assertion for the imported JSON data
const typedTimelineData = timelineData as TimelineEntry[]

const WorkExperience = () => {
  const workEntries = filterTimelineEntries(typedTimelineData, { type: 'work' })
  const sortedWorkEntries = sortTimelineEntries([...workEntries])

  const getStatusColor = (entry: TimelineEntry) => {
    if (entry.end === null) {
      return 'bg-green-600/20 text-green-400' // Active
    }
    if (entry.start) {
      const startDate = new Date(entry.start + '-01')
      const now = new Date()
      if (startDate > now) {
        return 'bg-yellow-600/20 text-yellow-400' // Future
      }
    }
    return 'bg-gray-600/20 text-gray-400' // Completed
  }

  const getStatusText = (entry: TimelineEntry) => {
    if (entry.end === null) {
      return 'Active'
    }
    if (entry.start) {
      const startDate = new Date(entry.start + '-01')
      const now = new Date()
      if (startDate > now) {
        return 'Future'
      }
    }
    return 'Completed'
  }

  return (
    <div className="space-y-8">
      {sortedWorkEntries.map((entry, index) => (
        <div key={index} className="card">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                {entry.title}
              </h3>
              <p className="text-purple-400 font-medium mb-1">
                {entry.org}
              </p>
              {entry.location && (
                <p className="text-gray-400 text-sm">
                  {entry.location}
                </p>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
              {/* Date Chip */}
              {entry.displayRange && (
                <span className="px-3 py-1 bg-slate-700/50 text-gray-200 text-sm rounded-full">
                  {entry.displayRange}
                </span>
              )}
              
              {/* Status Chip */}
              <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(entry)}`}>
                {getStatusText(entry)}
              </span>
            </div>
          </div>
          
          {/* Summary */}
          {entry.summary.length > 0 && (
            <ul className="space-y-2 mb-4">
              {entry.summary.map((item, idx) => (
                <li key={idx} className="text-gray-200 flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          )}
          
          {/* Tags */}
          {entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {entry.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-purple-600/20 text-purple-300 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default WorkExperience
