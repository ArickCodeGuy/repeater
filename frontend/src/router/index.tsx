import { Routes, Route } from 'react-router-dom';
import { ROUTER_ROUTES } from './constants';
import { HomeView } from '../views/Home/HomeView';
import { DeckPlay } from '../views/DeckPlay/DeckPlay';
import { DeckView } from '../views/DeckView/DeckView';
import { PlaylistView } from '../views/PlaylistView/PlaylistView';

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTER_ROUTES.HOME} element={<HomeView />} />
      <Route path={ROUTER_ROUTES.DECK_PLAY} element={<DeckPlay />} />
      <Route path={ROUTER_ROUTES.DECK} element={<DeckView />} />
      <Route path={ROUTER_ROUTES.PLAYLIST} element={<PlaylistView />} />
    </Routes>
  );
}
