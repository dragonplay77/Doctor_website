import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl"
          >
            Contact & Location
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            We'd love to hear from you. Reach out to schedule a tour or discuss care options for your loved ones.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="h-14 w-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="h-7 w-7 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Phone & Text</h3>
                    <p className="text-slate-600 mt-1">Available during normal business hours for calls or texts.</p>
                    <a href="tel:5022249546" className="text-sky-600 font-extrabold text-xl hover:underline mt-2 inline-block">
                      (502) 224-9546
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="h-14 w-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="h-7 w-7 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Email</h3>
                    <p className="text-slate-600 mt-1">Send us an inquiry and we'll respond as soon as possible.</p>
                    <a href="mailto:sadetdaycare@gmail.com" className="text-sky-600 font-bold hover:underline mt-2 inline-block">
                      sadetdaycare@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="h-14 w-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="h-7 w-7 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Our Location</h3>
                    <p className="text-slate-600 mt-1 font-medium italic">
                      4910 Bardstown Rd, Suite 104<br />
                      Louisville, KY 40291
                    </p>
                    <a 
                      href="https://www.google.com/maps/dir/?api=1&destination=4910+Bardstown+Rd+Louisville+KY+40291"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sky-600 font-bold text-sm mt-3 group"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="h-14 w-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="h-7 w-7 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Days & Hours</h3>
                    <div className="mt-2 space-y-1">
                      <p className="text-slate-600"><span className="font-semibold text-slate-800">Mon - Fri:</span> 8:00 AM – 4:30 PM</p>
                      <p className="text-slate-600"><span className="font-semibold text-slate-800">Saturday:</span> Closed</p>
                      <p className="text-slate-600"><span className="font-semibold text-slate-800">Sunday:</span> Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="p-8 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-3xl border border-pink-100 flex flex-col items-center gap-4 shadow-sm">
                <div className="text-center">
                  <h4 className="font-extrabold text-slate-900 text-lg">Follow Our Updates</h4>
                  <p className="text-slate-600 mt-1">See our daily activities</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 w-full">
                  <a
                    href="https://www.instagram.com/sadetadultdaycare?igsh=MTl2Z3NvdHRxa3RuNQ%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-medium shadow-md shadow-pink-500/20 hover:scale-105 transition-all active:scale-95 text-sm"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://www.facebook.com/people/Sadets-ADULT-DAY-CARE/61589740395603/?mibextid=wwXIfr&rdid=IpsnhQEcnfovnbeH&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Chws3FgW8%2F%3Fmibextid%3DwwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-medium shadow-md shadow-blue-500/20 hover:scale-105 transition-all active:scale-95 text-sm"
                  >
                    <Facebook className="h-4 w-4" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Large Interactive Map View */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-slate-100 rounded-[2.5rem] p-3 shadow-inner">
              <div className="w-full h-[500px] sm:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl relative bg-white">
                <iframe 
                  src="https://maps.google.com/maps?q=4910%20Bardstown%20Rd%20Louisville%20KY%2040291&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map for Sadet Adult Day Care"
                  className="grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
                
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Our Address</p>
                  <p className="text-slate-800 font-bold">4910 Bardstown Rd, Suite 104, Louisville, KY 40291</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
