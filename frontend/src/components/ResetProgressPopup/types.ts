export type ResetProgressPopupProps = {
  isShown: boolean;
  close: () => void;
  /** Playlist name, shown in the question */
  name: string;
  /** Resets the stats. The popup closes right after */
  onConfirm: () => void;
};
