import { Check, ShieldCheck, Zap, Star, Shield, Layout, Settings, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const packages = [
  {
    name: "Starter",
    price: "$2,500",
    description: "Essential professional presence for local care facilities.",
    features: [
      "Custom 5-Page React Website",
      "Mobile-First Responsive Design",
      "Google Maps Integration",
      "Standard Contact Form",
      "Fast 24-Hour Load Speeds"
    ],
    icon: Zap,
    color: "bg-slate-100",
    textColor: "text-slate-600"
  },
  {
    name: "Growth",
    price: "$4,000",
    description: "Designed to help you manage leads and grow your facility.",
    features: [
      "Everything in Starter",
      "Private Admin Lead Dashboard",
      "Real-Time Database Integration",
      "Advanced Google SEO Setup",
      "FREE 1-Year Domain Setup"
    ],
    icon: ShieldCheck,
    color: "bg-brand-light",
    textColor: "text-brand-primary",
    highlight: true
  },
  {
    name: "Complete",
    price: "$8,000",
    description: "Full clinical automation and advanced patient portal solution.",
    features: [
      "Everything in Growth",
      "Online Patient Scheduling System",
      "Secure HIPAA Digital Portal",
      "Intake Form Automation",
      "Professional Copywriting",
      "12 Months Priority Support"
    ],
    icon: Star,
    color: "bg-slate-900",
    textColor: "text-white"
  }
];

export default function Packages() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* Proposal Header */}
      <section className="bg-slate-950 py-24 px-4 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 bg-brand-primary/20 border border-brand-primary/30 rounded-full text-brand-accent text-[10px] font-black uppercase tracking-[0.3em] mb-8"
          >
            Digital Investment Proposal
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-display mb-8 font-bold leading-[1.1]">
            Scale Your Care with <br />
            <span className="text-brand-accent italic font-light">Modern Technology</span>
          </h1>
          <p className="text-slate-400 max-w-3xl mx-auto font-light leading-relaxed text-lg">
            Choose the investment level that aligns with your facility's vision. 
            Every tier is built on Google's global infrastructure for ultimate speed and enterprise-grade security.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 px-4 -mt-12 group/section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div 
                key={i} 
                className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 hover:shadow-2xl ${
                  pkg.highlight ? 'border-brand-primary ring-4 ring-brand-primary/10 shadow-xl' : 'border-slate-100'
                } ${pkg.name === "Complete" ? 'border-brand-accent shadow-xl bg-slate-950 text-white' : 'bg-white'}`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full z-10">
                    Most Popular
                  </div>
                )}
                {pkg.name === "Complete" && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-accent text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full z-10">
                    Full Automation
                  </div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl ${pkg.color} flex items-center justify-center mb-8`}>
                   <pkg.icon className={`h-7 w-7 ${pkg.textColor}`} />
                </div>

                <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                   <span className="text-4xl font-display font-black tracking-tighter text-slate-900">{pkg.price}</span>
                   <span className="text-slate-400 text-xs font-medium uppercase">one-time</span>
                </div>
                <p className="text-sm text-slate-500 mb-8 italic font-light leading-relaxed">
                  {pkg.description}
                </p>

                <div className="space-y-4 mb-12 flex-grow">
                  {pkg.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <div className="mt-1 p-0.5 rounded-full bg-brand-primary/10">
                        <Check className="h-3 w-3 text-brand-primary" />
                      </div>
                      <span className={`text-xs ${feature.includes('Scheduling') || feature.includes('Portal') ? 'font-bold text-slate-900' : 'text-slate-600'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={`mailto:Shekibreal@gmail.com?subject=Package Selection: ${pkg.name}&body=Hi Shekib, I've reviewed the proposal and would like to move forward with the ${pkg.name} Plan.`}
                  className={`w-full py-4 rounded-xl font-bold transition-all text-center ${
                    pkg.highlight 
                      ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/20 hover:scale-[1.02]' 
                      : pkg.name === "Complete"
                        ? 'bg-slate-950 text-white hover:scale-[1.02] shadow-xl shadow-black/20'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Select {pkg.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Plan Comparison</h2>
            <p className="text-slate-500 font-light italic">Compare every feature to find your perfect fit.</p>
          </div>
          <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Feature</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-900">Starter</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brand-primary">Growth</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brand-accent bg-brand-accent/5">Complete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {[
                    { f: "Custom React 18 Website", s: true, g: true, c: true },
                    { f: "Mobile Optimization", s: true, g: true, c: true },
                    { f: "Admin Lead Inbox Panel", s: false, g: true, c: true },
                    { f: "FREE 1-Year Domain", s: false, g: true, c: true },
                    { f: "Google SEO Mastery", s: false, g: "Standard", c: "Advanced" },
                    { f: "HIPAA-Secure Cloud", s: false, g: false, c: true },
                    { f: "Professional Copywriting", s: false, g: false, c: true },
                    { f: "Online Scheduling System", s: false, g: false, c: true },
                    { f: "Secure Patient Portal", s: false, g: false, c: true },
                    { f: "Intake Automation", s: false, g: false, c: true }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="p-6 font-medium text-slate-900">{row.f}</td>
                      <td className="p-6 text-slate-500">{typeof row.s === 'boolean' ? (row.s ? '✓' : '—') : row.s}</td>
                      <td className="p-6 font-bold text-brand-primary tracking-tighter">{typeof row.g === 'boolean' ? (row.g ? '✓' : '—') : row.g}</td>
                      <td className="p-6 font-bold text-brand-accent bg-brand-accent/5">{typeof row.c === 'boolean' ? (row.c ? '✓' : '—') : row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex p-6 bg-brand-light rounded-[2rem] mb-10 shadow-inner">
            <Shield className="h-10 w-10 text-brand-primary" />
          </div>
          <h3 className="text-4xl font-display font-bold text-slate-900 mb-8">Stability You Can Count On</h3>
          <p className="text-xl text-slate-600 leading-relaxed font-light italic mb-12">
            "We don't just build websites; we build clinical-grade digital platforms. 
            All patient data is encrypted, systems are 99.9% uptime guaranteed, and your 
            facility's growth is our primary metric for success."
          </p>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
            <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
              <Settings className="h-5 w-5" /> Google Firebase Backend
            </div>
            <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
              <Layout className="h-5 w-5" /> HIPAA Ready Infra
            </div>
            <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
              <ShieldCheck className="h-5 w-5" /> SSL Encrypted
            </div>
          </div>
        </div>
      </section>
      {/* Maintenance & Support Disclaimer */}
      <section className="py-24 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-display font-bold mb-6">Post-Launch & Maintenance</h2>
              <p className="text-slate-400 font-light leading-relaxed mb-6">
                To ensure your facility's digital infrastructure stays secure and high-performing, we provide ongoing technical support after your initial launch.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="h-5 w-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                    <span className="text-brand-accent text-[10px]">$</span>
                  </div>
                  <span><strong>Hourly Support:</strong> Maintenance and bug fixes are billed at a dedicated hourly rate.</span>
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="h-5 w-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                    <span className="text-brand-accent text-[10px]">+</span>
                  </div>
                  <span><strong>Feature Upgrades:</strong> Requests for new pages or custom features are quoted as separate project expansions.</span>
                </li>
              </ul>
            </div>
            <div className="w-full md:w-64 p-8 rounded-3xl bg-white/5 border border-white/10 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-accent mb-2">Technical Partner</p>
              <p className="text-sm italic text-slate-400">"My goal is to be your long-term tech strategist as your facility grows."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
