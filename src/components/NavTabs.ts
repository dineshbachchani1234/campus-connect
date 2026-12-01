import { HomeIcon, UserIcon, UsersIcon } from 'lucide-react'

/** The three top-level sections, shared by the bottom tab bar (phones) and the sidebar (tablets and laptops) */
export const NAV_TABS = [
  { to: '/home', label: 'Home', icon: HomeIcon },
  { to: '/groups', label: 'Groups', icon: UsersIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
]
