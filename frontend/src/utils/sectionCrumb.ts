import type { Crumb } from '../components/Breadcrumbs/types';
import { getSectionRoute } from './getSectionRoute';

/** "Offline" or "Online" crumb: the page listing that kind of decks and playlists */
export function sectionCrumb(online: boolean): Crumb {
  return { label: online ? 'Online' : 'Offline', to: getSectionRoute(online) };
}
