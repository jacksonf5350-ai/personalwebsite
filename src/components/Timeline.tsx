'use client'

import { useState } from 'react'
import timelineData from '@/data/timeline.json'
import { sortTimelineEntries, filterTimelineEntries, type TimelineEntry, type TimelineFilter } from '@/utils/timeline'

// Type assertion for the imported JSON data
const typedTimelineData = timelineData as TimelineEntry[]

const Timeline = () => {
  const [filter, setFilter] = useState<TimelineFilter>({ type: 'all' })
  
  const sortedEntries = sortTimelineEntries([...typedTimelineData])
  const filteredEntries = filterTimelineEntries(sortedEntries, filter)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'work':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
          </svg>
        )
      case 'project':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        )
      case 'education':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.083 12.083 0 01.665-6.479L12 14z" />
          </svg>
        )
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'project':
        return 'bg-purple-600/20 text-purple-400 border-purple-600/30'
      case 'education':
        return 'bg-green-600/20 text-green-400 border-green-600/30'
      default:
        return 'bg-gray-600/20 text-gray-400 border-gray-600/30'
    }
  }

  const getStatusColor = (entry: TimelineEntry) => {
    if (entry.end === null && entry.start) {
      const startDate = new Date(entry.start + '-01')
      const now = new Date()
      if (startDate <= now) {
        return 'bg-green-600/20 text-green-400' // Active
      }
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
    if (entry.end === null && entry.start) {
      const startDate = new Date(entry.start + '-01')
      const now = new Date()
      if (startDate <= now) {
        return 'Active'
      }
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
    <section id="timeline" className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Timeline
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive view of my professional journey, projects, and education
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" role="tablist" aria-label="Timeline filter options">
          {[
            { type: 'all', label: 'All' },
            { type: 'work', label: 'Work' },
            { type: 'project', label: 'Projects' },
            { type: 'education', label: 'Education' }
          ].map(({ type, label }) => (
            <button
              key={type}
              onClick={() => setFilter({ type: type as 'all' | 'work' | 'project' | 'education' })}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                filter.type === type
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
              }`}
              role="tab"
              aria-selected={filter.type === type}
              aria-controls={`timeline-${type}`}
              aria-label={`Filter timeline to show ${label.toLowerCase()} entries`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8" role="tabpanel" id={`timeline-${filter.type}`} aria-label={`Timeline entries filtered by ${filter.type}`}>
            {filteredEntries.map((entry, index) => (
              <div key={`${entry.type}-${index}`} className="relative" role="article" aria-label={`${entry.type} entry: ${entry.title}`}>
                {/* Timeline Line */}
                {index < filteredEntries.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-8 bg-slate-700"></div>
                )}
                
                <div className="flex items-start space-x-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${getTypeColor(entry.type)}`}>
                    {getTypeIcon(entry.type)}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="card">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">
                            {entry.title}
                          </h3>
                          {entry.org && (
                            <p className="text-purple-400 font-medium">
                              {entry.org}
                            </p>
                          )}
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline
