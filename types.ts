export type PageView = 'home' | 'lore';

export interface NavItem {
  label: string;
  id: string;
  action?: () => void;
}

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}