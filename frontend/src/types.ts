export type NestedArray<T> = Array<T | NestedArray<T>>;

/** Direction of a swipe or of a wasd / arrow key */
export type Direction = 'up' | 'down' | 'left' | 'right';
