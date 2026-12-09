import { KTitle } from 'figmaclone-uikit';
import type { UserInfoDto } from '@repeater/shared';
import type { ReactNode } from 'react';
import { showErrorAlert } from '../../components/Alert/showAlert';
import { DeckList } from '../../components/DeckList/DeckList';
import { OnlineDeckList } from '../../components/OnlineDeckList/OnlineDeckList';
import { OnlinePlaylistList } from '../../components/OnlinePlaylistList/OnlinePlaylistList';
import { PlaylistList } from '../../components/PlaylistList/PlaylistList';
import { useNavigate } from 'react-router-dom';
import { useCreateDeckFromFile } from '../../hooks/useCreateDeckFromFile';
import { useUserInfo } from '../../hooks/useUserInfo';
import { canAddLocalDeck } from '../../storage/localDecksStorage';
import { LOCAL_DECKS_LIMIT_MESSAGE } from '../../storage/LimitError';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { replaceRouteParams } from '../../router/replaceRouteParams';
import { NEW_ID } from '../../utils/newId';

export function HomeView() {
  const navigate = useNavigate();
  const userInfo = useUserInfo();
  const createDeckFromFile = useCreateDeckFromFile();

  /** Online section content: the list once loaded, otherwise the request's state */
  const online = (list: (info: UserInfoDto) => ReactNode) => {
    switch (userInfo.status) {
      case 'signedOut':
        return (
          <p className="ListCard-empty">
            Sign in to see what's saved to your account
          </p>
        );
      case 'loading':
        return <p className="ListCard-empty">Loading…</p>;
      case 'error':
        return <p className="ListCard-empty">{userInfo.message}</p>;
      case 'loaded':
        return list(userInfo.info);
    }
  };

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
                    iconLeft: 'plus',
                    title: 'New deck',
                    onClick: () =>
                      canAddLocalDeck()
                        ? navigate(replaceRouteParams('DECK', { id: NEW_ID }))
                        : showErrorAlert({
                            title: 'Deck limit reached',
                            content: LOCAL_DECKS_LIMIT_MESSAGE,
                          }),
                  },
                  {
                    iconLeft: 'file-import',
                    title: 'Create from file',
                    onClick: () => void createDeckFromFile(),
                  },
                ]}
              />
              <DeckList />
            </div>
            <div className="kcol-12">
              <KTitle children="Online Playlists" />
              {online((info) => (
                <OnlinePlaylistList
                  playlists={info.playlists}
                  onChanged={userInfo.reload}
                />
              ))}
            </div>
            <div className="kcol-12">
              <KTitle children="Online Decks" />
              {online((info) => (
                <OnlineDeckList
                  decks={info.decks}
                  onChanged={userInfo.reload}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}
