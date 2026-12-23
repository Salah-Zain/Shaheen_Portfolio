export const sections = ([
  ['top', 'Home'],
  ['well-wishers', 'Well Wishers'],
  ['story', 'About'],
  ['me', 'Roles'],
  ['ventures', 'Selected Ventures'],
  ['journey', 'Journey'],
  ['credits', 'On Stage & Recognition'],
  ['gallery', 'Gallery'],
  ['connect', 'Contact'],
] as const).map(([id, label], index) => ({
  id, label, number: String(index).padStart(2, '0'),
}));

export function sectionLabel(id: typeof sections[number]['id']) {
  const section = sections.find(section => section.id === id)!;
  return `${section.number} / ${section.label}`;
}

