
import React, { useState } from 'react';
import { X, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    postcode: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch('https://hooks.zapier.com/hooks/catch/24598887/uqqhisv/', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          fullName: `${formData.firstName} ${formData.lastName}`,
          leadSource: 'Crown Money Landing Page',
          submissionTimestamp: new Date().toISOString()
        }),
      });

      const fullName = `${formData.firstName} ${formData.lastName}`.trim();
      const params = new URLSearchParams({
        // OnceHub standard
        name: fullName,
        email: formData.email,
        phone: formData.phone,
        // Alternate formats
        firstName: formData.firstName,
        lastName: formData.lastName,
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone_number: formData.phone,
        emailAddress: formData.email,
      });
      setTimeout(() => {
        window.location.href = `https://oncehub.com/PAGE-50FBC97060?${params.toString()}`;
      }, 150);
    } catch (error) {
      console.error('Error submitting to Zapier:', error);
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();
      const params = new URLSearchParams({
        // OnceHub standard
        name: fullName,
        email: formData.email,
        phone: formData.phone,
        // Alternate formats
        firstName: formData.firstName,
        lastName: formData.lastName,
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone_number: formData.phone,
        emailAddress: formData.email,
      });
      window.location.href = `https://oncehub.com/PAGE-50FBC97060?${params.toString()}`;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#250B40]/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#E6DEEE] text-[#250B40] hover:bg-[#D8CDE8] transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="bg-[#250B40] p-8 text-center border-b border-[#321252]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6DEEE]/10 border border-[#E6DEEE]/20 text-[#E6DEEE] text-xs font-bold uppercase tracking-widest mb-4">
            Step 1 of 2: Basic Info
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Secure Your Strategy Session</h2>
          <p className="text-[#E6DEEE]/70">Fill in your details below to see your exact mortgage-free date.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="firstName" className="block text-sm font-bold text-[#250B40] mb-2 uppercase tracking-wide">First Name</label>
              <input
                required
                type="text"
                id="firstName"
                name="firstName"
                placeholder="e.g. John"
                className="w-full px-5 py-4 rounded-xl border border-[#E6DEEE] focus:border-[#250B40] focus:ring-4 focus:ring-[#250B40]/10 transition-all outline-none"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-bold text-[#250B40] mb-2 uppercase tracking-wide">Last Name</label>
              <input
                required
                type="text"
                id="lastName"
                name="lastName"
                placeholder="e.g. Citizen"
                className="w-full px-5 py-4 rounded-xl border border-[#E6DEEE] focus:border-[#250B40] focus:ring-4 focus:ring-[#250B40]/10 transition-all outline-none"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-[#250B40] mb-2 uppercase tracking-wide">Email Address</label>
              <input
                required
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                className="w-full px-5 py-4 rounded-xl border border-[#E6DEEE] focus:border-[#250B40] focus:ring-4 focus:ring-[#250B40]/10 transition-all outline-none"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-[#250B40] mb-2 uppercase tracking-wide">Phone Number</label>
              <input
                required
                type="tel"
                id="phone"
                name="phone"
                placeholder="0400 000 000"
                className="w-full px-5 py-4 rounded-xl border border-[#E6DEEE] focus:border-[#250B40] focus:ring-4 focus:ring-[#250B40]/10 transition-all outline-none"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="postcode" className="block text-sm font-bold text-[#250B40] mb-2 uppercase tracking-wide">Post Code</label>
            <input
              required
              type="text"
              id="postcode"
              name="postcode"
              placeholder="3000"
              className="w-full px-5 py-4 rounded-xl border border-[#E6DEEE] focus:border-[#250B40] focus:ring-4 focus:ring-[#250B40]/10 transition-all outline-none"
              value={formData.postcode}
              onChange={handleChange}
            />
          </div>

          <div className="pt-4">
            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full bg-[#250B40] hover:bg-[#321252] disabled:bg-[#E6DEEE] text-white font-black text-xl py-6 rounded-2xl shadow-xl shadow-[#250B40]/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  PROCESSING...
                </>
              ) : (
                <>
                  SEE IF I QUALIFY <ArrowRight className="w-6 h-6" />
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 text-slate-400 text-xs font-medium">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>100% SECURE & CONFIDENTIAL</span>
          </div>
        </form>
      </div>
    </div>
  );
};
