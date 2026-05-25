import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white tracking-tight">Sadet Adult Day Care</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Providing daytime care, engaging social activities, and supervision for adults while giving caregivers daytime relief and peace of mind.
            </p>
            <div className="pt-4">
              <a 
                href="https://www.instagram.com/sadetadultdaycare?igsh=MTl2Z3NvdHRxa3RuNQ%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white font-medium hover:shadow-lg hover:shadow-pink-500/20 transition-all active:scale-95 text-xs sm:text-sm"
              >
                <div className="flex items-center justify-center p-1 bg-white/20 rounded-lg">
                  <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span>Follow us on Instagram</span>
              </a>
            </div>
            <div className="pt-4">
              <a 
                href="https://www.facebook.com/people/Sadets-ADULT-DAY-CARE/61589740395603/?mibextid=wwXIfr&rdid=IpsnhQEcnfovnbeH&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Chws3FgW8%2F%3Fmibextid%3DwwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 text-white font-medium hover:shadow-lg hover:shadow-blue-500/20 transition-all active:scale-95 text-xs sm:text-sm"
              >
                <div className="flex items-center justify-center p-1 bg-white/20 rounded-lg">
                  <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span>Follow us on Facebook</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/transportation" className="hover:text-white transition-colors">Transportation</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-sky-400 shrink-0" />
                <span>4910 Bardstown Rd<br />Louisville, KY 40291</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-5 w-5 text-sky-400 shrink-0" />
                <a href="tel:5022249546" className="hover:text-white transition-colors">(502) 224-9546</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-sky-400 shrink-0" />
                <a href="mailto:sadetdaycare@gmail.com" className="hover:text-white transition-colors">sadetdaycare@gmail.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Hours of Operation</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <Clock className="h-5 w-5 text-sky-400 shrink-0" />
                <div>
                  <p className="font-medium text-white mb-1">Monday – Friday</p>
                  <p className="text-sky-300">8:00 AM – 4:30 PM</p>
                </div>
              </li>
              <li className="flex gap-3 items-start mt-4">
                <div className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-medium text-white mb-1">Saturday & Sunday</p>
                  <p className="text-slate-400">Closed</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          <p>© {new Date().getFullYear()} Sadet Adult Day Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
