import { KInput, KSelect, KTitle } from 'figmaclone-uikit';
import type { DeckItemContentEditProps } from './types';
import { DeckItemContentString } from '@repeater/shared';
import { CONTENT_TYPES, getContentTypeOptions } from './contentTypes';
import './styles.scss';

/** Plain text content */
export function DeckItemContentStringEdit({
  value,
  onUpdate,
  label,
}: DeckItemContentEditProps & { value: DeckItemContentString }) {
  return (
    <KInput
      value={value.str}
      label={label ?? 'Text'}
      required
      onChange={(str) => onUpdate(new DeckItemContentString(String(str)))}
    />
  );
}

/** Content types without an editor yet */
export function DeckItemContentDefaultEdit({
  value,
}: DeckItemContentEditProps) {
  return <div className="unsupported">Unsupported type {value.type}</div>;
}

/**
 * Editor for any `DeckItemContent`: shows its type and the editor for that type.
 * Add a branch here for each new content type.
 */
export function DeckItemContentEdit(props: DeckItemContentEditProps) {
  const { value, label, onUpdate } = props;

  const changeType = (type: string) => {
    if (type !== value.type) onUpdate(CONTENT_TYPES[type].create());
  };

  return (
    <>
      <KTitle children={label} />
      <div className="DeckItemContentEdit">
        <KSelect
          options={getContentTypeOptions(value.type)}
          value={value.type}
          label="Type"
          onChange={changeType}
        />
        {value instanceof DeckItemContentString ? (
          <DeckItemContentStringEdit {...props} value={value} />
        ) : (
          <DeckItemContentDefaultEdit {...props} />
        )}
      </div>
    </>
  );
}
