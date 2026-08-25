export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  vehicle: string;
  category: 'all' | 'paint-correction' | 'ceramic-coating' | 'interior' | 'exterior' | 'wheels';
  image: string;
  caption: string;
  highlights?: string[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  vehicle: string;
  serviceType: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  authorLabel: string;
  rating: number;
  date: string;
  badge?: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  vehicleMakeModel: string;
  vehicleType: 'sedan' | 'suv' | 'truck' | 'exotic';
  serviceId: string;
  preferredDate: string;
  notes: string;
}
