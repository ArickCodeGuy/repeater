import { Routes, Route } from 'react-router-dom';
import { ROUTER_ROUTES } from './constants';
import { AboutView } from '../views/About/AboutView';
import { HomeView } from '../views/Home/HomeView';
import { OfflineView } from '../views/Offline/OfflineView';
import { OnlineView } from '../views/Online/OnlineView';
import { DeckPlay } from '../views/GameView/GameView';
import { DeckView } from '../views/DeckView/DeckView';
import { PlaylistView } from '../views/PlaylistView/PlaylistView';

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTER_ROUTES.HOME} element={<HomeView />} />
      <Route path={ROUTER_ROUTES.OFFLINE} element={<OfflineView />} />
      <Route path={ROUTER_ROUTES.ONLINE} element={<OnlineView />} />
      <Route path={ROUTER_ROUTES.ABOUT} element={<AboutView />} />
      <Route path={ROUTER_ROUTES.GAME} element={<DeckPlay />} />
      <Route path={ROUTER_ROUTES.DECK} element={<DeckView />} />
      <Route path={ROUTER_ROUTES.PLAYLIST} element={<PlaylistView />} />
    </Routes>
  );
}
