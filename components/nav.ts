import { TRUTH } from '@/content/truth'

export const NAV = [
  { label: 'Work', href: '/work/' },
  { label: 'Skills', href: '/skills/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
  { label: 'Elsewhere', href: '/elsewhere/' },
] as const

const { links } = TRUTH.identity

/**
 * Every place he is on the web, in order. The footer, the menu's note and the
 * Elsewhere page all read this one list, so a count never goes stale.
 */
export const PROFILES = [
  { name: 'GitHub', href: links.github },
  { name: 'PyPI', href: links.lannotexPypi },
  { name: 'Hugging Face', href: links.huggingface },
  { name: 'Kaggle', href: links.kaggle },
  { name: 'X', href: links.x },
  { name: 'LinkedIn', href: links.linkedin },
  { name: 'spacedrift', href: links.studio },
  { name: 'PhilArchive', href: links.preprint },
  { name: 'Instagram', href: links.instagram },
] as const

export type ProfileName = (typeof PROFILES)[number]['name']

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']

/** "Nine places": the count in words, as the copy sets small numbers. */
export const placesLabel = (count: number = PROFILES.length) =>
  `${WORDS[count] ?? count} ${count === 1 ? 'place' : 'places'}`
