import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTER_ROUTES } from './constants';
import { HomeView } from '../views/Home/HomeView';
import { OfflineView } from '../views/Offline/OfflineView';
import { OnlineView } from '../views/Online/OnlineView';

// Pages opened from a list are separate chunks, loaded on first visit.
// The PWA precaches them, so they still work offline
const AboutView = lazy(() =>
  import('../views/About/AboutView').then((m) => ({ default: m.AboutView })),
);
const DeckPlay = lazy(() =>
  import('../views/GameView/GameView').then((m) => ({ default: m.DeckPlay })),
);
const DeckView = lazy(() =>
  import('../views/DeckView/DeckView').then((m) => ({ default: m.DeckView })),
);
const PlaylistView = lazy(() =>
  import('../views/PlaylistView/PlaylistView').then((m) => ({
    default: m.PlaylistView,
  })),
);

export function AppRouter() {
  return (
    <Suspense>
      <Routes>
        <Route path={ROUTER_ROUTES.HOME} element={<HomeView />} />
        <Route path={ROUTER_ROUTES.OFFLINE} element={<OfflineView />} />
        <Route path={ROUTER_ROUTES.ONLINE} element={<OnlineView />} />
        <Route path={ROUTER_ROUTES.ABOUT} element={<AboutView />} />
        <Route path={ROUTER_ROUTES.GAME} element={<DeckPlay />} />
        <Route path={ROUTER_ROUTES.DECK} element={<DeckView />} />
        <Route path={ROUTER_ROUTES.PLAYLIST} element={<PlaylistView />} />
      </Routes>
    </Suspense>
  );
}
