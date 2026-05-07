import { Service, Testimonial, PricingTier, TeamMember } from './types';

export const SERVICES: Service[] = [
  {
    id: 'haircut',
    name: 'Precision Haircut',
    description: 'Expertly crafted cuts tailored to your face shape and style preference.',
    price: '₹800+',
    icon: 'Scissors',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'styling',
    name: 'Luxury Styling',
    description: 'Professional blow-outs, curls, and updos for any special occasion.',
    price: '₹1200+',
    icon: 'Wind',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'spa',
    name: 'Hair Spa',
    description: 'Deep conditioning treatments to restore health and shine to your hair.',
    price: '₹1500+',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'coloring',
    name: 'Master Coloring',
    description: 'From subtle highlights to bold transformations using premium products.',
    price: '₹3000+',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'keratin',
    name: 'Keratin Treatment',
    description: 'Smoothing treatment to eliminate frizz and add long-lasting silkiness.',
    price: '₹5000+',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'facial',
    name: 'Elite Facial',
    description: 'Customized skin treatments for a radiant and youthful complexion.',
    price: '₹2500+',
    icon: 'User',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'makeup',
    name: 'Bridal Makeup',
    description: 'Exquisite bridal looks designed to make you shine on your big day.',
    price: '₹15000+',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'grooming',
    name: 'Beard Grooming',
    description: 'Precision trimming and conditioning for the modern gentleman.',
    price: '₹500+',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Anjali Sharma',
    role: 'Regular Client',
    content: 'The most premium salon experience in Paschim Vihar. The staff is professional and the results are always beyond expectations.',
    avatar: 'https://i.pravatar.cc/150?u=anjali'
  },
  {
    id: '2',
    name: 'Vikram Singh',
    role: 'Grooming Client',
    content: 'Highly impressed with the attention to detail. Their beard grooming service is top-notch. Definitely my go-to place now.',
    avatar: 'https://i.pravatar.cc/150?u=vikram'
  },
  {
    id: '3',
    name: 'Priya Kapoor',
    role: 'Bridal Client',
    content: 'I chose Sanrix for my wedding makeup and it was the best decision. I felt like a queen. Thank you to the amazing team!',
    avatar: 'https://i.pravatar.cc/150?u=priya'
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Essential',
    price: '₹1500',
    features: ['Precision Haircut', 'Blow Dry & Style', 'Head Massage', 'Basic Cleanup']
  },
  {
    id: 'premium',
    name: 'Signature',
    price: '₹3500',
    recommended: true,
    features: ['Elite Haircut', 'Hair Spa & Mask', 'Advanced Facial', 'Manicure']
  },
  {
    id: 'luxury',
    name: 'Royalty',
    price: '₹7500',
    features: ['Full Transformation', 'Keratin Therapy', 'Luxury Grooming', 'Bridal Consultation']
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Sameer Khan',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Elena Rose',
    role: 'Senior Stylist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    name: 'Raj Malhotra',
    role: 'Makeup Expert',
    image: 'https://images.unsplash.com/photo-1564564321837-a57b607064ef?auto=format&fit=crop&q=80&w=400'
  }
];
