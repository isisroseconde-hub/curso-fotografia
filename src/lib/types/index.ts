export interface LeadInput {
  email: string;
  source: 'hero-cta' | 'footer-cta';
}

export interface LeadResponse {
  success: boolean;
  message: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Module {
  number: number;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
  photo: string;
}

export interface Instructor {
  name: string;
  bio: string;
  credentials: string[];
  photo: string;
}
