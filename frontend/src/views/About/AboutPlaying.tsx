/** "Playing" section of the About page: how a game works */
export function AboutPlaying() {
  return (
    <>
      <h3>Playing</h3>
      <ul>
        <li>
          Click a playlist to play its cards in random order. "Shuffle by
          hardness and play" shows the cards you miss most first. The playlist
          page has both too.
        </li>
        <li>
          Swipe down (or press S / ↓) to see the answer, right (D / →) if you
          knew it, left (A / ←) if you didn't. Swipe up (W / ↑) to finish early.
        </li>
        <li>Double click or double tap a card to copy the text on screen.</li>
        <li>
          At the top: ✕ ends the session without saving anything, ‹ and › go to
          the previous or next card without answering it. On the right: the
          card's number of all, and the session time.
        </li>
        <li>
          The end card shows how many cards you got right, the success rate and
          the time, and saves them (online playlists to your account). Swipe up
          to go back to your playlists.
        </li>
      </ul>
    </>
  );
}
