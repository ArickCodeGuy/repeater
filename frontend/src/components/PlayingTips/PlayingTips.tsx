/** How a game works. Shown on the About page and in the game's help popup */
export function PlayingTips() {
  return (
    <ul className="PlayingTips">
      <li>
        Click a playlist to play its cards in random order. "Shuffle by hardness
        and play" shows the cards you miss most first. The playlist page has
        both too.
      </li>
      <li>
        Swipe down (or press S / ↓ / Space) to see the answer, right (D / →) if
        you knew it, left (A / ←) if you didn't. Swipe up (W / ↑), ✕ or your
        browser's Back end the session without saving, after asking.
      </li>
      <li>Double click or double tap a card to copy the text on screen.</li>
      <li>
        At the top: ✕ ends the session without saving anything, ‹ and › go to
        the previous or next card without answering it, ⓘ shows this help. On
        the right: the card's number of all, and the session time.
      </li>
      <li>
        The end card shows how many cards you got right, the success rate and
        the time, and saves them (online playlists to your account). Swipe up to
        go back to your playlists.
      </li>
    </ul>
  );
}
