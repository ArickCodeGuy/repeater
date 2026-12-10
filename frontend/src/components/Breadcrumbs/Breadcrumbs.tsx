import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ROUTER_ROUTES } from '../../router/constants';
import type { BreadcrumbsProps, Crumb } from './types';
import './styles.scss';

/** "Home / Offline / Deck name": where the page is. Crumbs with `to` are links */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const crumbs: Crumb[] = [{ label: 'Home', to: ROUTER_ROUTES.HOME }, ...items];

  return (
    <nav className="Breadcrumbs" aria-label="Breadcrumbs">
      {crumbs.map((crumb, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span className="separator" aria-hidden>
              /
            </span>
          )}
          {crumb.to && i < crumbs.length - 1 ? (
            <Link to={crumb.to} className="link">
              {crumb.label}
            </Link>
          ) : (
            <span className="current" aria-current="page">
              {crumb.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
