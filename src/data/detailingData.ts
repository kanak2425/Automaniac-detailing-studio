import { Service, GalleryItem, BeforeAfterItem, ReviewItem } from '../types';

export const BUSINESS_INFO = {
  name: 'AUTOMANIAC',
  subtitle: 'DETAILING STUDIO',
  fullLegalName: 'Automaniac Detailing Studio',
  address: '18 Strathearn Ave, Unit 27B',
  cityStateZip: 'Brampton, ON L6T 4X8',
  country: 'Canada',
  phone: '+1 647-410-6856',
  phoneRaw: '+16474106856',
  rating: '4.9',
  reviewsCount: '249+',
  googleMapsUrl: 'https://maps.google.com/?q=18+Strathearn+Ave+Unit+27B+Brampton+ON+L6T+4X8',
  hours: [
    { days: 'Monday – Friday', time: '8:30 AM – 6:30 PM' },
    { days: 'Saturday', time: '9:00 AM – 5:00 PM' },
    { days: 'Sunday', time: 'By Appointment' }
  ]
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'exterior-detailing',
    title: 'Exterior Detailing',
    subtitle: 'Deep Clean & Protection',
    description: "Deep cleaning, decontamination and finishing for a cleaner, glossier exterior.",
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Multi-stage foam pre-soak & hand wash',
      'Wheel barrels, tires & fender liner deep clean',
      'Clay bar decontamination & iron fallout remover',
      'Tire conditioning & streak-free glass clarity'
    ],
    tag: 'Essential Care'
  },
  {
    id: 'interior-detailing',
    title: 'Interior Detailing',
    subtitle: 'Deep Restoration & Sanitation',
    description: "Detailed cleaning and restoration of your vehicle's interior surfaces.",
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Deep carpet, floor mat & upholstery extraction',
      'Leather cleaning, conditioning & UV protection',
      'Air vent steam sanitation & crevices detailing',
      'Odor neutralization & interior matte dressing'
    ],
    tag: 'Complete Refresh'
  },
  {
    id: 'paint-correction',
    title: 'Paint Correction',
    subtitle: 'Swirl, Scratch & Haze Removal',
    description: "Careful correction of imperfections to restore clarity and gloss to the paint.",
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Digital paint depth gauge measurement',
      'Rotary & dual-action compound cutting stages',
      'Jeweling polish for extreme optical clarity',
      'Swirl, light scratch & oxidation eradication'
    ],
    tag: 'Precision Craft'
  },
  {
    id: 'ceramic-coating',
    title: 'Ceramic Coating',
    subtitle: 'Hydrophobic Shield & Mirror Gloss',
    description: "Long-lasting paint protection with enhanced gloss and hydrophobic performance.",
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Nano-ceramic bonding to clear coat surfaces',
      'Ultra-slick hydrophobic water beading effect',
      'High resistance against UV rays, bird drops & road salts',
      'Dramatically easier maintenance washing'
    ],
    tag: 'Ultimate Protection'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Multi-Stage Paint Correction & High Gloss Finishing',
    vehicle: 'Porsche 911 Carrera S',
    category: 'paint-correction',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=85',
    caption: 'Deep gloss reflection restored on Jet Black Metallic paint after 2-stage compounding and jeweling polish.',
    highlights: ['Swirl removal', 'Mirror reflection', 'Panel wipedown']
  },
  {
    id: 'gal-2',
    title: 'Ceramic Coating Hydrophobic Shield Application',
    vehicle: 'BMW M4 Competition',
    category: 'ceramic-coating',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=85',
    caption: 'Dual-layer professional grade ceramic coating cure showing instant ultra-slick hydrophobic water beading.',
    highlights: ['Hydrophobic beading', 'Self-cleaning gloss', 'UV protection']
  },
  {
    id: 'gal-3',
    title: 'Full Cabin Leather & Alcantara Restoration',
    vehicle: 'Mercedes-AMG C63',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85',
    caption: 'Gentle steam sanitation, deep leather nourishment, and matte factory finish on all dash components.',
    highlights: ['Steam sanitation', 'Leather nourishment', 'Crevice detailing']
  },
  {
    id: 'gal-4',
    title: 'Snow Foam Pre-Wash & Decontamination',
    vehicle: 'Audi RS6 Avant',
    category: 'exterior',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=85',
    caption: 'High-density pH-neutral foam encapsulation lifting road grime before safe two-bucket hand contact wash.',
    highlights: ['pH-neutral foam', 'Touch-free soak', 'Grit encapsulation']
  },
  {
    id: 'gal-5',
    title: 'Rotary Machine Polishing on Clear Coat',
    vehicle: 'Detailer at Work',
    category: 'paint-correction',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=85',
    caption: 'Precision dual-action machine polishing under high-CRI inspection LED lighting to eliminate micropolish haze.',
    highlights: ['LED inspection', 'Defect mapping', 'Even clearcoat cut']
  },
  {
    id: 'gal-6',
    title: 'Bespoke Wheel Barrel & Caliper Ceramic Treatment',
    vehicle: 'Range Rover Sport SVR',
    category: 'wheels',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85',
    caption: 'Iron decontaminated gloss black forged wheels with high-temperature ceramic coating applied to barrels and calipers.',
    highlights: ['Iron fallout de-con', 'Brake dust barrier', 'Satin tire dress']
  }
];

export const BEFORE_AFTER_DATA: BeforeAfterItem[] = [
  {
    id: 'ba-paint',
    title: 'Paint Correction & Swirl Eradication',
    vehicle: 'Black Metallic Sedan',
    serviceType: '2-Stage Machine Correction',
    beforeImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    afterImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Heavy Swirls & Dull Oxidation',
    afterLabel: 'Crystal-Clear Mirror Finish',
    description: 'Removing micro-marring, wash swirls, and haze to unlock profound depth and high-definition metallic flakes.'
  },
  {
    id: 'ba-exterior',
    title: 'Exterior Decontamination & Gloss Enhancement',
    vehicle: 'Performance Coupe',
    serviceType: 'Full Exterior Detail',
    beforeImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85',
    afterImage: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Road Film & Grime Buildup',
    afterLabel: 'Deep Decontaminated Gloss',
    description: 'Complete iron fallout removal, clay treatment, exhaust tip restoration, and synthetic hydrophobic sealant.'
  },
  {
    id: 'ba-interior',
    title: 'Full Cabin & Leather Deep Restoration',
    vehicle: 'Luxury SUV Cabin',
    serviceType: 'Deep Interior Extraction',
    beforeImage: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85',
    afterImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85',
    beforeLabel: 'Wear, Oils & Dust in Vents',
    afterLabel: 'Factory Matte & Sanitized',
    description: 'Hot-water extraction on carpets, gentle degreasing of steering wheel oils, and UV leather conditioning.'
  }
];

export const WHY_US_POINTS = [
  {
    title: 'Attention to Detail',
    description: 'Every surface and finish receives careful attention.'
  },
  {
    title: 'Professional Finish',
    description: 'Focused on delivering a clean, polished and refined result.'
  },
  {
    title: 'Quality Service',
    description: 'A straightforward detailing experience built around your vehicle.'
  },
  {
    title: 'Customer Satisfaction',
    description: 'Backed by hundreds of customer reviews.'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    quote: "They paid attention to every small detail, and the service was quick and clean.",
    authorLabel: 'Verified Google Reviewer',
    rating: 5,
    date: 'Brampton, ON'
  },
  {
    id: 'rev-2',
    quote: "Their prices are unbelievably affordable – much cheaper than the market rate!",
    authorLabel: 'Verified Google Reviewer',
    rating: 5,
    date: 'Brampton, ON'
  },
  {
    id: 'rev-3',
    quote: "Price was cheap and work was well do.",
    authorLabel: 'Verified Google Reviewer',
    rating: 5,
    date: 'Brampton, ON'
  }
];
