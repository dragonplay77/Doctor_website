import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
      setFormData({ name: '', phone: '', message: '' });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 bg-white min-h-screen">
      <section className="bg-brand-light py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Contact Us</h2>
          <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">We're Here to Support Your Family</h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Have questions about eligibility, services, or want to schedule a tour? Reach out today.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 font-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h3 className="text-3xl font-display mb-8">Get In Touch</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Call Us Anywhere</p>
                      <a href="tel:+18001234567" className="text-xl font-display font-bold text-slate-900 border-b-2 border-brand-primary/20 hover:border-brand-primary transition-all">(800) 123-4567</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Email Our Team</p>
                      <a href="mailto:info@compassioncare.com" className="text-xl font-display font-bold text-slate-900 border-b-2 border-brand-primary/20 hover:border-brand-primary transition-all">info@compassioncare.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-brand-primary" />
                    </div>
                    <div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Visit Our Facility</p>
                      <p className="text-xl font-display font-bold text-slate-900 leading-tight">123 Caring Way,<br />Springfield, ST 12345</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="rounded-[3rem] overflow-hidden h-[350px] bg-slate-100 border border-slate-200 relative shadow-inner">
                <iframe
                  title="CompassionCare Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  src="https://maps.google.com/maps?q=123%20Caring%20Way%20Springfield%20IL&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-50 p-10 md:p-14 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
               {isSuccess ? (
                 <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-20 h-20 rounded-full bg-brand-primary/10 flex items-center justify-center">
                       <CheckCircle2 className="h-10 w-10 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-display mb-2">Message Sent!</h3>
                      <p className="text-slate-500 max-w-sm">Thank you for reaching out. One of our intake specialists will contact you within 24 hours.</p>
                      
                      <div className="mt-8 p-6 bg-slate-50 border border-slate-100 rounded-2xl">
                        <div className="flex items-center gap-2 text-brand-primary font-bold text-xs uppercase tracking-widest mb-2">
                          <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse" />
                          Live Status
                        </div>
                        <p className="text-sm text-slate-600 font-light mb-4">
                          Your message has been logged in the <span className="font-bold">Admin Panel</span> and an alert has been sent to <span className="font-bold">Shekibreal@gmail.com</span>.
                        </p>
                        <a href="/#/admin-inbox" className="text-xs text-brand-primary underline font-bold">View in Admin Panel →</a>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="text-brand-primary font-bold hover:underline"
                    >
                      Send another message
                    </button>
                 </div>
               ) : (
                 <>
                   <h3 className="text-3xl font-display mb-8">Send a Message</h3>
                   <form onSubmit={handleSubmit} className="space-y-6">
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Full Name</label>
                       <input 
                         required
                         type="text" 
                         value={formData.name}
                         onChange={(e) => setFormData({...formData, name: e.target.value})}
                         placeholder="Jane Doe"
                         className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all italic font-light"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Phone Number</label>
                       <input 
                         required
                         type="tel" 
                         value={formData.phone}
                         onChange={(e) => setFormData({...formData, phone: e.target.value})}
                         placeholder="(555) 000-0000"
                         className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all italic font-light"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Message</label>
                       <textarea 
                         required
                         rows={4}
                         value={formData.message}
                         onChange={(e) => setFormData({...formData, message: e.target.value})}
                         placeholder="Tell us about your needs..."
                         className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all italic font-light resize-none"
                       />
                     </div>
                     {error && <p className="text-red-500 text-sm">{error}</p>}
                     <button 
                       disabled={isSubmitting}
                       type="submit" 
                       className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20 disabled:opacity-50"
                     >
                       <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                       <Send className="h-5 w-5" />
                     </button>
                   </form>
                 </>
               )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
