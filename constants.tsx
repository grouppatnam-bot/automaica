import {
  Cpu,
  BookOpen,
  Users,
  Magnet,
  MessageSquare,
  Phone,
  MessageCircle,
  GitMerge,
  Mail,
  Share2,
  Megaphone,
  Filter,
  Layout,
  CreditCard,
  FileText
} from 'lucide-react';
import { ServiceItem } from './types';

export const APP_NAME = "Automaica";

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-solution',
    title: 'All-in-One AI Solution',
    description: 'A comprehensive ecosystem integrating every aspect of your business operations with intelligent automation.',
    icon: Cpu,
    category: 'core'
  },
  {
    id: 'lms',
    title: 'AI Learning Management',
    description: 'Automated course delivery, student tracking, and AI-driven personalized learning paths.',
    icon: BookOpen,
    category: 'infrastructure'
  },
  {
    id: 'crm',
    title: 'Smart CRM',
    description: 'Customer Relationship Management that updates itself. Track leads and deals without manual entry.',
    icon: Users,
    category: 'core'
  },
  {
    id: 'lead-gen',
    title: 'Automated Lead Gen',
    description: 'Scrape, qualify, and outreach to prospects on autopilot using advanced data strategies.',
    icon: Magnet,
    category: 'growth'
  },
  {
    id: 'chatbots',
    title: 'AI Chatbots',
    description: '24/7 intelligent support agents trained on your data to handle inquiries and bookings.',
    icon: MessageSquare,
    category: 'communication'
  },
  {
    id: 'voice-calling',
    title: 'AI Voice Calling',
    description: 'Human-like voice agents for inbound support and outbound appointment setting.',
    icon: Phone,
    category: 'communication'
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp API',
    description: 'Direct integration for automated messaging, broadcasts, and customer support via WhatsApp.',
    icon: MessageCircle,
    category: 'communication'
  },
  {
    id: 'workflows',
    title: 'Custom Workflows',
    description: 'Connect your favorite apps (Zapier, Make) to eliminate repetitive manual tasks forever.',
    icon: GitMerge,
    category: 'infrastructure'
  },
  {
    id: 'email-sms',
    title: 'Email & SMS Automation',
    description: 'Drip campaigns and instant notifications that nurture leads into paying customers.',
    icon: Mail,
    category: 'communication'
  },
  {
    id: 'social-media',
    title: 'Social Media Autopilot',
    description: 'Content scheduling, engagement, and trend monitoring powered by AI agents.',
    icon: Share2,
    category: 'growth'
  },
  {
    id: 'ad-launcher',
    title: 'AI Ad Launcher',
    description: 'Create, launch, and optimize high-converting ad campaigns across platforms in seconds.',
    icon: Megaphone,
    category: 'growth'
  },
  {
    id: 'funnels',
    title: 'Sales Funnels',
    description: 'High-converting landing page architectures designed to maximize ROI.',
    icon: Filter,
    category: 'growth'
  },
  {
    id: 'websites',
    title: 'Modern Websites',
    description: 'Blazing fast, SEO-optimized websites built to capture and convert traffic.',
    icon: Layout,
    category: 'infrastructure'
  },
  {
    id: 'payments',
    title: 'Payment Integration',
    description: 'Seamless checkout experiences supporting Stripe, PayPal, and crypto.',
    icon: CreditCard,
    category: 'infrastructure'
  },
  {
    id: 'invoicing',
    title: 'Auto-Invoicing',
    description: 'Generate and send professional invoices automatically when milestones are met.',
    icon: FileText,
    category: 'infrastructure'
  }
];