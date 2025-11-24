import React from 'react';
import { Twitter, Linkedin, Instagram, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-950 border-t border-brand-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-brand-400 to-brand-600 p-1.5 rounded-lg">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Automaica</span>
            </div>
            <p className="text-brand-300/60 max-w-sm mb-6">
              We build intelligent systems that work while you sleep. The future of business is automated.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-brand-400 hover:text-brand-300 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-brand-400 hover:text-brand-300 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-brand-400 hover:text-brand-300 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-brand-300/60 text-sm">
              <li><a href="#" className="hover:text-brand-300 transition-colors">AI Chatbots</a></li>
              <li><a href="#" className="hover:text-brand-300 transition-colors">Lead Generation</a></li>
              <li><a href="#" className="hover:text-brand-300 transition-colors">Workflow Automation</a></li>
              <li><a href="#" className="hover:text-brand-300 transition-colors">CRM Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4 text-brand-300/60 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@automaica.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-300/40">
          <p>© {new Date().getFullYear()} Automaica. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};