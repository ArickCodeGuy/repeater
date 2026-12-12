import { KTitle } from 'react-uikit';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { DeckList } from '../../components/DeckList/DeckList';
import { InfoTooltip } from '../../components/InfoTooltip/InfoTooltip';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { useDeckTitleActions } from '../Home/useDeckTitleActions';
import { usePlaylistTitleActions } from '../Home/usePlaylistTitleActions';
import {
  LocalDecksTooltip,
  LocalPlaylistsTooltip,
} from '../Home/SectionTooltips';

/** `/offline`: playlists and decks stored in this browser. No account needed */
export function OfflineView() {
  const deckActions = useDeckTitleActions(null);
  const playlistActions = usePlaylistTitleActions(null);

  return (
    <DefaultLayout>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Offline' }]} />
          <div className="krow">
            <div className="kcol-12">
              <KTitle
                actionsPresetStyle="SECONDARY"
                actions={playlistActions.local}
              >
                Local Playlists
                <InfoTooltip>
                  <LocalPlaylistsTooltip />
                </InfoTooltip>
              </KTitle>
              <PlaylistList />
            </div>
            <div className="kcol-12">
              <KTitle
                actionsPresetStyle="SECONDARY"
                actions={deckActions.local}
              >
                Local Decks
                <InfoTooltip>
                  <LocalDecksTooltip />
                </InfoTooltip>
              </KTitle>
              <DeckList />
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
