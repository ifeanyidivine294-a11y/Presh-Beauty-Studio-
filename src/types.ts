export type ServiceId = 'bridal' | 'event' | 'gele' | 'training';

export interface BeautyService {
  id: ServiceId;
  title: string;
  shortTagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  priceDisplay: string;
}

export type PortfolioCategory =
  | 'All Looks'
  | 'Bridal'
  | 'Event Glam'
  | 'Traditional'
  | 'Gele'
  | 'Natural Makeup';

export interface PortfolioLook {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Looks'>;
  image: string;
  alt: string;
  caption: string;
}

export type BookingCategory = 'Personal Beauty Booking' | 'Occasion / Group Booking';

export type LocationMode = 'travel' | 'studio';

export interface BookingRecord {
  reference: string;
  submittedAt: string;
  status: 'Pending Studio Confirmation';
  flowType: 'beauty-appointment' | 'training-application';
  bookingCategory: BookingCategory;
  serviceId: ServiceId;
  serviceTitle: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  personalDetails?: {
    purpose: string;
    preferredStyle: string;
    preferredDate: string;
    additionalPreferences: string;
  };
  groupDetails?: {
    occasionType: string;
    eventDate: string;
    eventLocation: string;
    makeupPeopleCount: string;
    gelePeopleCount: string;
    servicesRequired: string[];
    preferredArrivalTime: string;
    additionalRequirements: string;
  };
  locationDetails?: {
    mode: LocationMode;
    address?: string;
    city?: string;
    state?: string;
    landmark?: string;
    directions?: string;
    preferredArrivalTime?: string;
    studioDate?: string;
    studioTime?: string;
    peopleAttending?: string;
  };
  trainingDetails?: {
    residentialAddress: string;
    ageRange: string;
    previousExperience: string;
    skillLevel: string;
    trainingInterests: string[];
    reasonForLearning: string;
    trainingPreference: 'Personal Makeup Training' | 'Professional Makeup Training' | 'Both Personal & Professional';
    preferredStartDate: string;
    referralSource: string;
    hasMakeupKit: 'Yes' | 'No';
    additionalExpectations: string;
  };
}

export interface ContactEnquiry {
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
