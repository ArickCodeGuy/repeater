import { KIcon } from 'figmaclone-uikit';
import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { ROUTER_ROUTES } from '../../router/constants';
import './styles.scss';

type IconName = ComponentProps<typeof KIcon>['name'];

const SECTIONS: { to: string; icon: IconName; title: string; text: string }[] =
  [
    {
      to: ROUTER_ROUTES.OFFLINE,
      icon: 'laptop',
      title: 'Offline',
      text: 'Decks and playlists kept in this browser. No account needed',
    },
    {
      to: ROUTER_ROUTES.ONLINE,
      icon: 'cloud',
      title: 'Online',
      text: 'Decks and playlists saved to your account, on any device',
    },
  ];

/** `/`: what the site is, and links to the offline and online pages */
export function HomeView() {
  return (
    <DefaultLayout>
      <section className="section HomeView">
        <div className="container">
          <h1 className="title">Repeater</h1>
          <p className="lead">
            Flash cards to remember things: swipe through a deck. Knowledge at
            the tip of your finger.
          </p>
          <div className="sections">
            {SECTIONS.map((section) => (
              <Link key={section.to} to={section.to} className="section-link">
                <KIcon name={section.icon} size={32} />
                <span className="section-title">{section.title}</span>
                <span className="section-text">{section.text}</span>
              </Link>
            ))}
          </div>
          <p className="about">
            New here?{' '}
            <Link to={ROUTER_ROUTES.ABOUT} className="link">
              How it works
            </Link>
          </p>
        </div>
      </section>
    </DefaultLayout>
  );
}
