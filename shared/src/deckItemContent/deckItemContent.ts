/**
 * User should be able to put here: strings, links, image urls, ect...
 * Should probably be abstract class with implementations as classes
 * Should be serializable because we will need to store this in database as JSON strings
 */
export declare abstract class DeckItemContent {
  abstract type: string;
  abstract toString(): string;
}
export interface DeckItemContentStatic<
  T extends DeckItemContent = DeckItemContent,
> {
  readonly type: string;
  fromString(str: string): T;
}
