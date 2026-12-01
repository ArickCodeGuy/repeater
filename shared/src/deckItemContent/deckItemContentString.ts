import { DeckItemContent, DeckItemContentStatic } from './deckItemContent.js';

export type DeckItemContentStringJSON = {
  type: string;
  str: string;
};

const isStringJSON = (value: unknown): value is DeckItemContentStringJSON =>
  typeof value === 'object' &&
  value !== null &&
  (value as DeckItemContentStringJSON).type === DeckItemContentString.type &&
  typeof (value as DeckItemContentStringJSON).str === 'string';

/** Plain text content. Serialized as `{"type":"String","str":"..."}` */
export class DeckItemContentString implements DeckItemContent {
  static readonly type = 'String';

  public type = DeckItemContentString.type;
  public str: string;

  constructor(str: string) {
    this.str = str;
  }

  toJSON(): DeckItemContentStringJSON {
    return { type: this.type, str: this.str };
  }

  toString(): string {
    return JSON.stringify(this.toJSON());
  }

  /** Inverse of `toString`. Throws if `json` is not a serialized string content. */
  static fromString(json: string): DeckItemContentString {
    const parsed: unknown = JSON.parse(json);
    if (!isStringJSON(parsed)) {
      throw new Error(`Not a ${DeckItemContentString.type} content: ${json}`);
    }
    return new DeckItemContentString(parsed.str);
  }
}

DeckItemContentString satisfies DeckItemContentStatic<DeckItemContentString>;
