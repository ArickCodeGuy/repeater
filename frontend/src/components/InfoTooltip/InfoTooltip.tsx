import type { ReactNode } from 'react';
import { KIcon, KTooltip } from 'react-uikit';
import './styles.scss';

type InfoTooltipProps = {
  /** Shown on hover or keyboard focus of the icon */
  children: ReactNode;
};

/** `circle-info` icon that explains the thing next to it in a tooltip */
export function InfoTooltip({ children }: InfoTooltipProps) {
  return (
    <KTooltip className="InfoTooltip" content={children} placement="bottom">
      {/* Focusable, so keyboard users can open the tooltip too */}
      <span className="InfoTooltip-icon" tabIndex={0} aria-label="Help">
        <KIcon name="circle-info" />
      </span>
    </KTooltip>
  );
}
