export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'general' | 'cosmetic' | 'surgical';
  duration: string;
  price: string;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'Dental Cleaning',
    description: 'Professional teeth cleaning and polishing to remove plaque and tartar buildup.',
    icon: '🦷',
    category: 'general',
    duration: '60 min',
    price: '$120'
  },
  {
    id: '2',
    name: 'Dental Exam',
    description: 'Comprehensive oral examination including X-rays and cavity detection.',
    icon: '🔍',
    category: 'general',
    duration: '45 min',
    price: '$80'
  },
  {
    id: '3',
    name: 'Teeth Whitening',
    description: 'Professional whitening treatment for a brighter, more confident smile.',
    icon: '✨',
    category: 'cosmetic',
    duration: '90 min',
    price: '$450'
  },
  {
    id: '4',
    name: 'Dental Filling',
    description: 'Tooth-colored composite fillings to restore decayed or damaged teeth.',
    icon: '🔧',
    category: 'general',
    duration: '60 min',
    price: '$200'
  },
  {
    id: '5',
    name: 'Root Canal',
    description: 'Endodontic treatment to save infected or damaged teeth.',
    icon: '🏥',
    category: 'surgical',
    duration: '90 min',
    price: '$800'
  },
  {
    id: '6',
    name: 'Dental Crowns',
    description: 'Custom-made crowns to restore and protect damaged teeth.',
    icon: '👑',
    category: 'cosmetic',
    duration: '120 min',
    price: '$1,200'
  },
  {
    id: '7',
    name: 'Tooth Extraction',
    description: 'Safe and comfortable tooth removal when necessary.',
    icon: '🩺',
    category: 'surgical',
    duration: '45 min',
    price: '$250'
  },
  {
    id: '8',
    name: 'Dental Implants',
    description: 'Permanent tooth replacement solution with titanium implants.',
    icon: '🦴',
    category: 'surgical',
    duration: '180 min',
    price: '$3,500'
  },
  {
    id: '9',
    name: 'Veneers',
    description: 'Thin porcelain shells to enhance the appearance of your smile.',
    icon: '💎',
    category: 'cosmetic',
    duration: '120 min',
    price: '$1,500'
  }
];

export const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];
