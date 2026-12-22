/**
 * @author eLeet Coderz (Team 3)
 * @description The signed-in screens in sidebar order, each with the index and file-style path shown in the
 *   sidebar and above every page title ("03 // /TASKS"). One list, so the two can never disagree.
 * @traces SE-NFR-05
 */
export interface Section {
  to: string;
  label: string;
  icon: string;
  index: string;
  path: string;
}

export const NAV: Section[] = [
  { to: '/dashboard', label: 'Home', icon: 'home', index: '01', path: '/home' },
  { to: '/projects', label: 'Projects', icon: 'folder', index: '02', path: '/projects' },
  { to: '/board', label: 'Tasks', icon: 'tasks', index: '03', path: '/tasks' },
  { to: '/performance', label: 'Charts', icon: 'chart', index: '04', path: '/charts' },
  { to: '/costs', label: 'Cost', icon: 'dollar', index: '05', path: '/cost' },
  { to: '/people', label: 'People', icon: 'users', index: '06', path: '/people' },
  { to: '/calendar', label: 'Calendar', icon: 'calendar', index: '07', path: '/calendar' },
  { to: '/time', label: 'Time tracking', icon: 'clock', index: '08', path: '/time' },
];

const FOOTER_SECTIONS: Section[] = [
  { to: '/notifications', label: 'Notifications', icon: 'bell', index: '09', path: '/notifications' },
  { to: '/settings', label: 'Profile & settings', icon: 'users', index: '10', path: '/settings' },
];

/** The section a URL belongs to; a single task (/tasks/:id) lives under Tasks. */
export function sectionFor(pathname: string): Section | undefined {
  const root = pathname.startsWith('/tasks/') ? '/board' : pathname;
  return [...NAV, ...FOOTER_SECTIONS].find((s) => root === s.to || root.startsWith(`${s.to}/`));
}
