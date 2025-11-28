import { Testimonial, ServiceItem, FaqItem } from './types';

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Ali R.", location: "Shepherds Bush", text: "The staff are incredibly friendly and always go out of their way to help. Best pharmacy experience I’ve had in London." },
  { id: 2, name: "Maria D.", location: "White City", text: "Booked my travel vaccines here. Smooth process, professional and very welcoming staff." },
  { id: 3, name: "James T.", location: "Hammersmith", text: "Prescription delivery is always on time. Much better service than big chains nearby." },
  { id: 4, name: "Sarah L.", text: "Excellent independent pharmacy. Friendly staff and fast delivery!" },
  { id: 5, name: "David K.", text: "Much better than Boots – they actually care." },
  { id: 6, name: "Emma W.", text: "Got my travel vaccines done here. Smooth and professional." },
  { id: 7, name: "Robert P.", text: "Their prescription delivery saved me during covid. Highly recommend." },
  { id: 8, name: "Fatima A.", text: "Lovely people, always smiling and very helpful." },
  { id: 9, name: "Chris M.", text: "Always stocked and quick service." },
  { id: 10, name: "Anonymous", text: "Private and discrete service, especially for sensitive issues." },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'travel',
    title: 'Travel Clinic & Vaccinations',
    description: 'Protect your health before you travel. We offer professional travel vaccinations and advice for all destinations, including Hajj/Umrah.',
    features: ['Yellow Fever', 'Typhoid & Hepatitis', 'Malaria Prevention', 'Travel Certificates'],
    iconName: 'Plane',
    linkText: 'Book Your Vaccination Today',
    linkTo: '/services'
  },
  {
    id: 'prescription',
    title: 'Prescription Dispensing & Delivery',
    description: 'Quick, hassle-free prescription services with free local delivery in W12 and surrounding areas.',
    features: ['Free W12 Delivery', 'NHS & Private', 'Electronic Prescriptions', 'Medicine Reviews'],
    iconName: 'Truck',
    linkText: 'Order Your Prescription',
    linkTo: '/services'
  },
  {
    id: 'sexual-health',
    title: 'Sexual Health & Erectile Dysfunction',
    description: 'Confidential advice and effective private treatment. No queues, no judgement, just professional care.',
    features: ['Private Consultations', 'Erectile Dysfunction', 'Emergency Contraception', 'Discrete Service'],
    iconName: 'HeartPulse',
    linkText: 'Speak Privately with Our Pharmacist',
    linkTo: '/services'
  }
];

export const FAQS: FaqItem[] = [
  { question: "Do you offer same-day prescription delivery in W12?", answer: "Yes! We provide fast Prescription Delivery in London W12, often same-day for orders received before 2 PM." },
  { question: "Is your travel clinic walk-in or appointment only?", answer: "We support both, but appointments are highly recommended for faster service and to ensure stock availability." },
  { question: "Do you offer medicines for erectile dysfunction?", answer: "Yes. We offer safe and discreet ED consultations and treatments without needing a prior GP prescription in many cases." },
  { question: "Do you accept NHS and private prescriptions?", answer: "Yes, we fully service both NHS electronic prescriptions and private paper/electronic prescriptions." }
];

export const CONTACT_INFO = {
  address: "Globe Chemist, Shepherds Bush, London W12",
  phone: "020 8123 4567",
  email: "info@globechemist.co.uk",
  hours: "Mon-Fri: 9am - 7pm | Sat: 9am - 5pm | Sun: Closed"
};