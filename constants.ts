import { Droplets, ShieldCheck, Sparkles, Activity, Clock, Award, Phone, MapPin, Mail } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    title: 'Molecular Balance',
    description: 'Precision chemical calibration ensuring perfectly pH-balanced water safe for the most sensitive skin.',
    icon: Droplets,
    image: 'https://picsum.photos/600/800?random=1',
  },
  {
    title: 'Deep Scrub Protocol',
    description: 'Robotic and manual exfoliation of pool surfaces to remove biofilm, algae, and calcification.',
    icon: Sparkles,
    image: 'https://picsum.photos/600/800?random=2',
  },
  {
    title: 'Equipment Diagnostics',
    description: 'Enterprise-grade audit of pumps, filters, and heaters using thermal imaging and acoustic analysis.',
    icon: Activity,
    image: 'https://picsum.photos/600/800?random=3',
  },
  {
    title: 'Preventative Shield',
    description: 'Proactive maintenance schedules designed to identify failure points before they interrupt your leisure.',
    icon: ShieldCheck,
    image: 'https://picsum.photos/600/800?random=4',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Evelyn St. Claire',
    role: 'Estate Manager',
    text: 'HydroScapes transformed our neglected infinity pool into the centerpiece of the property. Their attention to detail is borderline obsessive, which is exactly what we need.',
    rating: 5,
  },
  {
    name: 'Marcus Thorne',
    role: 'Hotelier',
    text: 'In the hospitality industry, downtime is lost revenue. HydroScapes provides a level of reliability that is unmatched. The water is simply crystalline.',
    rating: 5,
  },
  {
    name: 'Sarah Jenkins',
    role: 'Residential Client',
    text: 'I didn\'t know my pool could look this good. It sparkles like a diamond now. The team is professional, uniformed, and incredibly efficient.',
    rating: 5,
  },
];

export const STATS = [
  { label: 'Gallons Purified', value: '10M+' },
  { label: 'Elite Clients', value: '500+' },
  { label: 'Years Excellence', value: '15' },
  { label: 'Service Radius', value: '50mi' },
];