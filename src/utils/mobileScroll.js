export const MOBILE_SECTIONS = [
  { id: 'home', path: '/' },
  { id: 'about', path: '/about' },
  { id: 'skills', path: '/skills' },
  { id: 'projects', path: '/projects' },
  { id: 'education', path: '/education' },
  { id: 'contact', path: '/contact' },
];

export function pathToSectionId(pathname) {
  if (pathname === '/certificates') return 'education';
  const match = MOBILE_SECTIONS.find((s) => s.path === pathname);
  return match ? match.id : 'home';
}

export function scrollToSection(sectionId, behavior = 'smooth') {
  if (typeof window === 'undefined') return;
  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior, block: 'start' });
  }
}
