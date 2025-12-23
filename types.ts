
import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  whatsappMsg: string;
}

export interface ServiceCategory {
  id: string;
  category: string;
  icon: LucideIcon;
  items: ServiceItem[];
}

export interface HeroService {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  whatsappMsg: string;
}

export interface NavItem {
  label: string;
  href: string;
}
