import { KIcon, KTooltip } from 'react-uikit';
import './styles.scss';

/** Answer cell while answers are hidden: the text shows on hover or keyboard focus */
export function HiddenAnswer({ text }: { text: string }) {
  return (
    <KTooltip content={text}>
      <span className="HiddenAnswer" tabIndex={0} aria-label="Show answer">
        <KIcon name="eye-slash" /> Hover to see
      </span>
    </KTooltip>
  );
}
