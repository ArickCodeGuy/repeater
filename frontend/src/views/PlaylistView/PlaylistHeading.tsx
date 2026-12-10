import { KTitle } from 'figmaclone-uikit';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { sectionCrumb } from '../../utils/sectionCrumb';

type PlaylistHeadingProps = {
  isCreate: boolean;
  isOnline: boolean;
  /** Stored name, for the breadcrumbs */
  name: string;
};

/** Breadcrumbs and title of the playlist page */
export function PlaylistHeading({
  isCreate,
  isOnline,
  name,
}: PlaylistHeadingProps) {
  const kind = isOnline ? 'online playlist' : 'playlist';
  return (
    <>
      <Breadcrumbs
        items={[
          sectionCrumb(isOnline),
          { label: isCreate ? 'New playlist' : name },
        ]}
      />
      <KTitle>{isCreate ? `New ${kind}` : `Editing ${kind}`}</KTitle>
    </>
  );
}
