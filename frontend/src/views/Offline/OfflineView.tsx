import { KIcon, KTitle, KTooltip } from 'react-uikit';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { DeckList } from '../../components/DeckList/DeckList';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { useDeckTitleActions } from '../Home/useDeckTitleActions';
import { usePlaylistTitleActions } from '../Home/usePlaylistTitleActions';

function PlaylistViewTooltipContent() {
  return (
    <>
      <div>
        <KIcon name="eye" /> View playlist
      </div>
    </>
  );
}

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
                Local Playlists{' '}
                {/* TODO: Describe in content what actions and clicking on card does */}
                {/* Put content in separate component */}
                <KTooltip
                  content={<PlaylistViewTooltipContent />}
                  className="tooltip-text-style"
                >
                  <KIcon name="circle-info" />{' '}
                </KTooltip>
              </KTitle>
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
