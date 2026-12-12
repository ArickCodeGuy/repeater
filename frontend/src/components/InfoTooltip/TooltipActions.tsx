import type { KIconProps } from 'react-uikit';
import { KIcon } from 'react-uikit';

export type TooltipAction = { icon: KIconProps['name']; text: string };

type TooltipActionsProps = {
  /** What clicking the card itself does. Omitted when there is nothing to click */
  click?: string;
  actions: TooltipAction[];
};

/** Tooltip content of a section: what clicking a card and each of the buttons does */
export function TooltipActions({ click, actions }: TooltipActionsProps) {
  return (
    <div className="TooltipActions">
      {click && (
        <div>
          <KIcon name="hand-pointer" /> {click}
        </div>
      )}
      {actions.map((action) => (
        <div key={action.text}>
          <KIcon name={action.icon} /> {action.text}
        </div>
      ))}
    </div>
  );
}
