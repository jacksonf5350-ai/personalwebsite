export interface TimelineEntry {
  type: 'work' | 'project' | 'education';
  title: string;
  org: string | null;
  location: string | null;
  start: string | null;
  end: string | null;
  displayRange: string;
  summary: string[];
  tags: string[];
  links: Array<{ label: string; href: string }>;
}

export interface TimelineFilter {
  type: 'all' | 'work' | 'project' | 'education';
}

/**
 * Sorts timeline entries in reverse chronological order
 * Present items (end: null) are prioritized over completed items
 * Ties are broken by start date
 */
export function sortTimelineEntries(entries: TimelineEntry[]): TimelineEntry[] {
  return entries.sort((a, b) => {
    const now = new Date();
    const nowStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    
    // Get priority scores (lower number = higher priority)
    const getPriority = (entry: TimelineEntry) => {
      if (entry.end === null && entry.start && entry.start <= nowStr) return 1; // Active
      if (entry.end !== null) return 2; // Completed
      if (entry.start && entry.start > nowStr) return 3; // Future
      return 4; // No date
    };
    
    const aPriority = getPriority(a);
    const bPriority = getPriority(b);
    
    // If different priorities, sort by priority
    if (aPriority !== bPriority) {
      return aPriority - bPriority;
    }
    
    // Within same priority, sort by date
    const aDate = a.end || a.start;
    const bDate = b.end || b.start;
    
    if (!aDate && !bDate) return 0;
    if (!aDate) return 1;
    if (!bDate) return -1;
    
    // Compare dates (YYYY-MM format) - reverse chronological
    if (aDate > bDate) return -1;
    if (aDate < bDate) return 1;
    
    // If dates are equal, sort by start date
    if (a.start && b.start) {
      if (a.start > b.start) return -1;
      if (a.start < b.start) return 1;
    }
    
    return 0;
  });
}

/**
 * Filters timeline entries by type
 */
export function filterTimelineEntries(
  entries: TimelineEntry[], 
  filter: TimelineFilter
): TimelineEntry[] {
  if (filter.type === 'all') {
    return entries;
  }
  
  return entries.filter(entry => entry.type === filter.type);
}

/**
 * Gets all unique tags from timeline entries
 */
export function getAllTags(entries: TimelineEntry[]): string[] {
  const tagSet = new Set<string>();
  entries.forEach(entry => {
    entry.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

/**
 * Formats a date range for display
 */
export function formatDateRange(start: string | null, end: string | null): string {
  if (!start) return '';
  
  const formatMonth = (dateStr: string) => {
    const [year, month] = dateStr.split('-');
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };
  
  const startFormatted = formatMonth(start);
  const endFormatted = end ? formatMonth(end) : 'Present';
  
  return `${startFormatted} – ${endFormatted}`;
}

/**
 * Checks if an entry is currently active (end is null and start is in the past)
 */
export function isActiveEntry(entry: TimelineEntry): boolean {
  if (entry.end !== null) return false;
  if (!entry.start) return false;
  
  const now = new Date();
  const startDate = new Date(entry.start + '-01');
  
  return startDate <= now;
}

/**
 * Checks if an entry is in the future (start date is in the future)
 */
export function isFutureEntry(entry: TimelineEntry): boolean {
  if (!entry.start) return false;
  
  const now = new Date();
  const startDate = new Date(entry.start + '-01');
  
  return startDate > now;
}
