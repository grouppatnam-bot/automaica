import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: 'core' | 'communication' | 'growth' | 'infrastructure';
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface AnalysisResult {
  recommendedServices: string[];
  summary: string;
}