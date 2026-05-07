export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}
