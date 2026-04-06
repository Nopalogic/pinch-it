type BaseNavItem = {
  title: string;
  icon?: React.ElementType;
};

type NavItem = BaseNavItem & {
  url: string;
  items?: never;
};

type NavGroup = {
  title?: string;
  items: NavItem[];
};

export type { NavGroup, NavItem };
