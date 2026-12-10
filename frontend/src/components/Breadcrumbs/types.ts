export type Crumb = {
  label: string;
  /** Link target; the current page (last crumb) has none */
  to?: string;
};

export type BreadcrumbsProps = {
  /** Trail after "Home", which is always first */
  items: Crumb[];
};
