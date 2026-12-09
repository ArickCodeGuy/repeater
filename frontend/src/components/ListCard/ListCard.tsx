import { KButton } from 'figmaclone-uikit';
import { Link } from 'react-router-dom';
import { truncate } from '../../utils/truncate';
import './styles.scss';
import type { ListCardProps } from './types';

const DESCRIPTION_MAX_LENGTH = 30;

/**
 * Card for main page lists. The whole card is a link to `to` (if given);
 * action buttons sit above the link, so clicking them doesn't follow it.
 */
export function ListCard({
  title,
  description,
  to,
  actions = [],
}: ListCardProps) {
  return (
    <article className="ListCard">
      {to ? (
        <Link className="ListCard-link" to={to} title={title}>
          {title}
        </Link>
      ) : (
        <span className="ListCard-link" title={title}>
          {title}
        </span>
      )}
      <p className="ListCard-description" title={description}>
        {truncate(description, DESCRIPTION_MAX_LENGTH)}
      </p>
      {actions.length > 0 && (
        <div className="ListCard-actions">
          {actions.map((action) => (
            <KButton
              key={action.label}
              size="MINI"
              presetStyle="SECONDARY"
              iconLeft={action.icon}
              title={action.label}
              disabled={action.disabled}
              onClick={action.onClick}
            >
              <span className="visually-hidden">{action.label}</span>
            </KButton>
          ))}
        </div>
      )}
    </article>
  );
}
