export interface VenueFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface EventService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  recommendedGuests: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'stage' | 'dining' | 'setup';
  image: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  eventType?: string;
  date?: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  numberOfGuests: string;
  cateringPreference: string;
  additionalMessage: string;
}
