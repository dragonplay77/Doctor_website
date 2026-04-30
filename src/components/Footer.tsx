import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-primary p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-tight">
                CompassionCare
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing a safe, engaging, and supportive environment for seniors.
              We believe every individual deserves care that is respectful,
              professional, and compassionate.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:text-brand-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:text-brand-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:text-brand-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-brand-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Our Services</Link></li>
              <li><Link to="/gallery" className="hover:text-brand-primary transition-colors">Photo Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-brand-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-display font-semibold mb-6">Services</h3>
            <ul className="space-y-4 text-sm">
              <li>Medical Monitoring</li>
              <li>Daily Social Activities</li>
              <li>Nutritious Meals</li>
              <li>Safe Transportation</li>
              <li>Physical Therapy Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-display font-semibold mb-6">Get In Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-primary shrink-0" />
                <span>123 Caring Way,<br />Springfield, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-primary" />
                <a href="tel:+18001234567" className="hover:text-brand-primary transform-colors">(800) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand-primary" />
                <a href="mailto:info@compassioncare.com" className="hover:text-brand-primary transition-colors">info@compassioncare.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
          <p>© 2026 CompassionCare Adult Day Health. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="/#pricing" className="hover:text-slate-300">Project Proposal</a>
            <Link to="/admin-inbox" className="hover:text-slate-300">Admin</Link>
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
