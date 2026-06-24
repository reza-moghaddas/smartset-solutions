import { label } from 'framer-motion/client';
import { Briefcase, Home, UserCheck } from 'lucide-react';

//define a dynamic route prefix
export const ROUTE_PREFIX = '/pages';

export const NAV_LINKS = [
  { label: 'Home', href: `${ROUTE_PREFIX}/homepage` },
  { label: 'For Businesses', href: `${ROUTE_PREFIX}/business` },
  { label: 'For Homes', href: `${ROUTE_PREFIX}/homes` },
  { label: 'For People', href: `${ROUTE_PREFIX}/people` },
  { label: 'Products', href: `${ROUTE_PREFIX}/products`},
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'business',
    title: 'Smart for Business',
    description: 'Optimize efficiency, enterprise security, and workspace automation.',
    features: ['Commercial Automation & Lighting', 'Enterprise Network Infrastructure', 'Smart Security & Access Control'],
    icon: Briefcase,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'home',
    title: 'Smart for Home',
    description: 'Transform your living space with seamless, intelligent integration.',
    features: ['Smart Home Ecosystems', 'Climate & Energy Management', 'Home Theater & Audio Systems'],
    icon: Home,
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'people',
    title: 'Smart for People',
    description: 'Personal technology tailored to wellness, productivity, and modern lifestyles.',
    features: ['Personal Cybersecurity setups', 'Biometric & Health Integrations', 'Assisted Living Automation'],
    icon: UserCheck,
    imageUrl: 'https://images.unsplash.com/photo-1576675466969-38eeae4b41f6?auto=format&fit=crop&w=800&q=80',
  },
];