/**
 * Breadcrumb Component
 * 
 * Displays navigation breadcrumb that syncs with the URL.
 * Fully clickable and works with browser back/forward buttons.
 */

import { Link, useLocation } from 'react-router-dom';
import { getSportById, getCompetitionById } from '../data/mockData';

export function Breadcrumb() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  // Build breadcrumb items from path
  const breadcrumbItems = buildBreadcrumbItems(pathSegments);

  if (breadcrumbItems.length <= 1) {
    return null; // Don't show breadcrumb on home page
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm flex-wrap">
        {breadcrumbItems.map((item, index) => (
          <li key={item.path} className="flex items-center gap-2">
            {index > 0 && (
              <svg 
                className="w-4 h-4 text-gray-400 dark:text-gray-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 5l7 7-7 7" 
                />
              </svg>
            )}
            {item.isActive ? (
              <span className="font-medium text-gray-900 dark:text-white">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface BreadcrumbItem {
  label: string;
  path: string;
  isActive: boolean;
}

function buildBreadcrumbItems(segments: string[]): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: 'Home', path: '/sports/nav', isActive: false }
  ];

  // Find the index where "nav" appears (after "sports")
  const navIndex = segments.indexOf('nav');
  if (navIndex === -1) return items;

  const relevantSegments = segments.slice(navIndex + 1);

  if (relevantSegments.length >= 1) {
    // Sport level
    const sportSlug = relevantSegments[0];
    const sport = getSportById(sportSlug);
    items.push({
      label: sport?.name || sportSlug,
      path: `/sports/nav/${sportSlug}`,
      isActive: relevantSegments.length === 1
    });
  }

  if (relevantSegments.length >= 2) {
    // Competition level
    const sportSlug = relevantSegments[0];
    const competitionSlug = relevantSegments[1];
    const competition = getCompetitionById(competitionSlug);
    items.push({
      label: competition?.name || competitionSlug,
      path: `/sports/nav/${sportSlug}/${competitionSlug}`,
      isActive: true
    });
  }

  // Mark the last item as active
  if (items.length > 0) {
    items[items.length - 1].isActive = true;
  }

  return items;
}

// Compact breadcrumb for headers
export function CompactBreadcrumb() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const breadcrumbItems = buildBreadcrumbItems(pathSegments);

  if (breadcrumbItems.length <= 1) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
      {breadcrumbItems.slice(0, -1).map((item, index) => (
        <span key={item.path}>
          {index > 0 && <span className="mx-1">/</span>}
          <Link to={item.path} className="hover:text-primary-500 transition-colors">
            {item.label}
          </Link>
        </span>
      ))}
    </div>
  );
}
