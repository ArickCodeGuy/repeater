import { KTitle } from 'figmaclone-uikit';
import { DeckList } from '../../components/DeckList/DeckList';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { useNavigate } from 'react-router-dom';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { NEW_ID } from '../../utils/newId';

export function HomeView() {
  const navigate = useNavigate();

  return (
    <DefaultLayout>
      <section className="section">
        <div className="container">
          <div className="krow">
            <div className="kcol-12">
              <KTitle children="Local Playlists" />
              <PlaylistList />
            </div>
            <div className="kcol-12">
              <KTitle
                children="Local Decks"
                actions={[
                  {
                    // New deck
                    iconLeft: 'plus',
                    onClick: () =>
                      navigate(replaceRouteParams('DECK', { id: NEW_ID })),
                  },
                ]}
              />
              <DeckList />
            </div>
            <div className="kcol-12">
              <KTitle children="Online Playlists" />
              {/* TODO: fetch from server if logged in */}
            </div>
            <div className="kcol-12">
              <KTitle children="Online Decks" />
              {/* TODO: fetch from server if logged in */}
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
