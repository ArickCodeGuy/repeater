import { KInput } from 'figmaclone-uikit';
import type { CSSProperties } from 'react';
import type { NameDescriptionFieldsProps } from './types';

/** Disabled id, required name and description inputs. Used by deck and playlist forms */
export function NameDescriptionFields(props: NameDescriptionFieldsProps) {
  return (
    <div className="krow" style={{ '--column-gap': '10px' } as CSSProperties}>
      <div className="kcol-12 kcol-md-2">
        <KInput value={props.id} label="Id" disabled />
      </div>
      <div className="kcol-12 kcol-md-10">
        <KInput value={props.name} label="Name" required disabled={props.disabled} onChange={props.onNameChange} />
      </div>
      <div className="kcol-12">
        <KInput value={props.description} label="Description" disabled={props.disabled} onChange={props.onDescriptionChange} />
      </div>
    </div>
  );
}
