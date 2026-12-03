import { KTitle } from 'figmaclone-uikit';
import { DeckList } from '../../components/DeckList/DeckList';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';

export function HomeView() {
  return (
    <DefaultLayout>
      <section className="section">
        <div className="container">
          <div className="krow">
            <div className="kcol-12">
              <KTitle children="Playlists" />
              <PlaylistList />
            </div>
            <div className="kcol-12">
              <KTitle children="Decks" />
              <DeckList />
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
