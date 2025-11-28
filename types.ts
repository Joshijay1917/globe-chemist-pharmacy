export interface Testimonial {
  id: number;
  name: string;
  location?: string;
  text: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features?: string[];
  iconName: 'Plane' | 'Pill' | 'HeartPulse' | 'Stethoscope' | 'Truck';
  linkText: string;
  linkTo: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}