import type { UserInfoDto } from '@repeater/shared';
import { KTitle } from 'react-uikit';
import type { ReactNode } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { OnlineDeckList } from '../../components/OnlineDeckList/OnlineDeckList';
import { OnlinePlaylistList } from '../../components/OnlinePlaylistList/OnlinePlaylistList';
import { useUserInfo } from '../../hooks/useUserInfo';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { useDeckTitleActions } from '../Home/useDeckTitleActions';
import { usePlaylistTitleActions } from '../Home/usePlaylistTitleActions';

/** `/online`: the signed in user's playlists and the decks saved to the account */
export function OnlineView() {
  const userInfo = useUserInfo();
  const info = userInfo.status === 'loaded' ? userInfo.info : null;
  const deckActions = useDeckTitleActions(info);
  const playlistActions = usePlaylistTitleActions(info);

  /** Section content: the list once loaded, otherwise the request's state */
  const content = (list: (info: UserInfoDto) => ReactNode) => {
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
          <Breadcrumbs items={[{ label: 'Online' }]} />
          <div className="krow">
            <div className="kcol-12">
              <KTitle
                children="Online Playlists"
                actionsPresetStyle="SECONDARY"
                actions={playlistActions.online}
              />
              {content((info) => (
                <OnlinePlaylistList
                  playlists={info.playlists}
                  onChanged={userInfo.reload}
                />
              ))}
            </div>
            <div className="kcol-12">
              <KTitle
                children="Online Decks"
                actionsPresetStyle="SECONDARY"
                actions={deckActions.online}
              />
              {content((info) => (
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
