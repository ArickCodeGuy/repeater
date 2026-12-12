import type { KIconProps } from 'react-uikit';
import { KIcon } from 'react-uikit';

export type TooltipAction = { icon: KIconProps['name']; text: string };

type TooltipActionsProps = {
  /** What clicking the card itself does */
  click: string;
  actions: TooltipAction[];
};

/** Tooltip content of a list section: what clicking a card and each of its buttons does */
export function TooltipActions({ click, actions }: TooltipActionsProps) {
  return (
    <div className="TooltipActions">
      <div>
        <KIcon name="hand-pointer" /> {click}
      </div>
      {actions.map((action) => (
        <div key={action.icon}>
          <KIcon name={action.icon} /> {action.text}
        </div>
      ))}
    </div>
  );
}
