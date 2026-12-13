import { KTitle } from 'react-uikit';
import { Link } from 'react-router-dom';
import {
  MAX_DECK_ITEMS,
  MAX_LOCAL_DECKS,
  MAX_USER_DECKS,
  MAX_USER_PLAYLISTS,
} from '@repeater/shared';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { DefaultLayout } from '../../layouts/DefaultLayout/DefaultLayout';
import { ROUTER_ROUTES } from '../../router/constants';
import { AboutPlaying } from './AboutPlaying';
import './styles.scss';

/** `/about`: what the site is for and how to use it */
export function AboutView() {
  return (
    <DefaultLayout>
      <section className="section AboutView">
        <div className="container">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <KTitle>About Repeater</KTitle>
          <p>
            Repeater helps you remember things by repeating them: words of a
            language, capitals, terms before an exam. You make flash cards with
            a question and an answer, then go through them until you know them.
            It keeps track of which cards you get wrong, so you can practice
            those first.
          </p>

          <h3>The parts</h3>
          <ul>
            <li>
              <b>Deck</b>: a set of cards, each with a question and an answer
              (up to {MAX_DECK_ITEMS} cards).
            </li>
            <li>
              <b>Playlist</b>: the cards of one deck you want to practice, with
              your results for each card. One deck can have several playlists.
            </li>
            <li>
              <b>Game</b>: going through a playlist's cards one by one.
            </li>
          </ul>

          <h3>How to use it</h3>
          <ol>
            <li>
              Create a deck and add cards, or create one from a JSON file (made
              with "Download as JSON").
            </li>
            <li>
              Create a playlist from the deck: "Create playlist" on the deck's
              card, or "New playlist" above the playlists. It starts empty: open
              it and add the cards you want to practice ("Add all" or "Add from
              deck"). A playlist file (its "Download as JSON") can be brought
              back with "Create from JSON", results included.
            </li>
            <li>Play it (see below). The results are saved to the playlist.</li>
          </ol>

          <AboutPlaying />

          <h3>Offline and online</h3>
          <p>
            <Link to={ROUTER_ROUTES.OFFLINE} className="link">
              Offline
            </Link>{' '}
            decks and playlists live in this browser only: no account needed,
            but they are lost if the browser's data is cleared (up to{' '}
            {MAX_LOCAL_DECKS} decks).
          </p>
          <p>
            <Link to={ROUTER_ROUTES.ONLINE} className="link">
              Online
            </Link>{' '}
            ones are saved to your account, so you can use them on any device
            (up to {MAX_USER_DECKS} decks and {MAX_USER_PLAYLISTS} playlists). A
            new online deck is private; press "Publish" to let other users find
            and use it. Playlists are always private.
          </p>
          <p>
            You can move between the two: "Upload online" makes an online copy
            of a local deck, and "Create offline copy" makes a local copy of an
            online one.
          </p>
        </div>
      </section>
    </DefaultLayout>
  );
}
