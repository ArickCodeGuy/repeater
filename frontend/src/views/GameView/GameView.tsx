import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ROUTER_ROUTES } from '../../router/constants';
import { parseShuffleParam } from '../../utils/getGameUrl';
import { GamePlay } from './GamePlay';
import { useGameSource } from './useGameSource';
import './styles.scss';

/** Shown instead of the game while the playlist loads, or if it can't be played */
function GameMessage({ title, text }: { title: string; text?: string }) {
  return (
    <div className="GameView">
      <div className="GameView-message">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <Link to={ROUTER_ROUTES.HOME} className="link">
          Go to the main page
        </Link>
      </div>
    </div>
  );
}

/**
 * `/game/:id`: plays local playlist `id`, or online playlist `id` with `?online=1`.
 * `?shuffle=1` shuffles the cards randomly, `?shuffle=2` by hardness, for this game only
 */
export function DeckPlay() {
  const { id } = useParams<'id'>();
  const [searchParams] = useSearchParams();
  const online = searchParams.get('online') === '1';
  const shuffleMode = parseShuffleParam(searchParams.get('shuffle'));
  const state = useGameSource(id, online);

  switch (state.status) {
    case 'loading':
      return <GameMessage title="Loading…" />;
    case 'notFound':
      return <GameMessage title="Playlist not found" />;
    case 'error':
      return (
        <GameMessage title="Could not load the playlist" text={state.message} />
      );
    case 'loaded':
      return <GamePlay source={state.source} shuffleMode={shuffleMode} />;
  }
}
