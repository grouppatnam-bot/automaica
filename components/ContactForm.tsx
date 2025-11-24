import React, { useState } from 'react';
import { Send, Loader2, Sparkles, CheckCircle } from 'lucide-react';
import { analyzeInquiry } from '../services/geminiService';
import { ContactFormData } from '../types';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAIAnalysis = async () => {
    if (!formData.message || formData.message.length < 10) return;
    setIsAnalyzing(true);
    const response = await analyzeInquiry(formData.message, formData.company || 'Their Business');
    setAiResponse(response);
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Here you would typically send the data to a backend
  };

  return (
    <section id="contact" className="py-24 bg-brand-900 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side: Copy */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Automate Your Success?
            </h2>
            <p className="text-lg text-brand-200 mb-8">
              Tell us about your business bottlenecks. Our AI models can instantly analyze your needs and suggest the perfect automation stack.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Free Strategy Audit</h4>
                  <p className="text-brand-300/70 text-sm">We analyze your current workflow.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Custom Implementation</h4>
                  <p className="text-brand-300/70 text-sm">Tailored solutions, not templates.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">24/7 Support</h4>
                  <p className="text-brand-300/70 text-sm">Our systems run while you sleep.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-brand-950/50 backdrop-blur-lg border border-brand-800 rounded-2xl p-8 shadow-xl">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-brand-200">We'll be in touch with your custom plan shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-brand-300 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-brand-900/50 border border-brand-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-300 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full bg-brand-900/50 border border-brand-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="Acme Inc"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-brand-900/50 border border-brand-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-brand-300">How can we help?</label>
                    {!aiResponse && formData.message.length > 10 && (
                      <button
                        type="button"
                        onClick={handleAIAnalysis}
                        disabled={isAnalyzing}
                        className="text-xs flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors"
                      >
                        {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        {isAnalyzing ? 'Analyzing...' : 'AI Analyze Request'}
                      </button>
                    )}
                  </div>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-brand-900/50 border border-brand-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    placeholder="I need to automate my lead generation..."
                  />
                </div>

                {/* AI Response Area */}
                {aiResponse && (
                  <div className="bg-brand-900/80 border border-brand-700/50 rounded-lg p-4 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-brand-400" />
                      <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">AI Consultant Recommendation</span>
                    </div>
                    <p className="text-sm text-brand-100 italic">"{aiResponse}"</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-brand-500 hover:bg-brand-400 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Book Your Discovery Call
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};