export type HostelCategory = 
  | 'Mountain & Riverside' 
  | 'Yoga & River Retreat' 
  | 'Heritage & Culture' 
  | 'Beach & Coastal' 
  | 'Urban & Workation';

export interface Room {
  id: string;
  name: string;
  type: 'dorm' | 'private';
  capacity: string;
  beds: string;
  pricePerNight: number;
  description: string;
  image: string;
  amenities: string[];
  isPopular?: boolean;
}

export interface Amenity {
  id: string;
  label: string;
  iconName: string;
  highlight?: boolean;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  tag?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'exterior' | 'rooms' | 'common' | 'cafe' | 'activities';
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  description?: string;
}

export interface Hostel {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  location: string;
  category: HostelCategory;
  tagline: string;
  shortDescription: string;
  fullDescription: string[];
  coverImage: string;
  heroImage: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  currency: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  checkInTime: string;
  checkOutTime: string;
  googleMapsUrl: string;
  nearbyAttractions: NearbyAttraction[];
  amenities: Amenity[];
  rooms: Room[];
  experiences: Experience[];
  gallery: GalleryItem[];
  vibeBadges: string[];
}

