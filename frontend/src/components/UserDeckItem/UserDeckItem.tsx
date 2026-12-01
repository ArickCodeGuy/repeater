import { UserDeckItemProps } from './types';

export function UserDeckItem(props: UserDeckItemProps) {
  return (
    <div className="UserDeckItem">
      <div className="name">{props.name}</div>
      <div className="description">{props.description}</div>
    </div>
  );
}
