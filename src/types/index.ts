export type NavItem = {
  label: string;
  href: string;
  hasMega?: boolean;
};

export type NoveltyCard = {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
};

export type ServiceCard = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon?: string;
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};
