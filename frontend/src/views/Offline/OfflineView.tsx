import { KTitle } from 'react-uikit';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { DeckList } from '../../components/DeckList/DeckList';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { useDeckTitleActions } from '../Home/useDeckTitleActions';

/** `/offline`: playlists and decks stored in this browser. No account needed */
export function OfflineView() {
  const deckActions = useDeckTitleActions(null);

  return (
    <DefaultLayout>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Offline' }]} />
          <div className="krow">
            <div className="kcol-12">
              {/* TODO: add actions: "Create new", "Create from JSON" */}
              <KTitle children="Local Playlists" />
              <PlaylistList />
            </div>
            <div className="kcol-12">
              <KTitle
                children="Local Decks"
                actionsPresetStyle="SECONDARY"
                actions={deckActions.local}
              />
              <DeckList />
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
