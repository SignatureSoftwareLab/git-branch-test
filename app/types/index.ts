export interface RevenueStream {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role?: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: string;
  className?: string;
  onClick?: () => void;
}
