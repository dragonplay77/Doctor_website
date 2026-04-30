import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, UserCheck, Clock, ArrowRight, Phone, Check, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    photos: '',
    copywriting: '',
    practiceDetails: '',
    servicesInfo: '',
    domainName: '',
    targetAudience: '',
    feedback: ''
  });

  const handleSelectPackage = (planName: string) => {
    setSelectedPlan(planName);
  };

  const handleSendEmail = () => {
    const subject = `CompassionCare Project Options: ${selectedPlan}`;
    const body = `Hi Shekib,

I have reviewed the proposal and selected the ${selectedPlan}.

--- PROJECT DETAILS ---

1. Practice & Mission:
${formData.practiceDetails || 'Not specified'}

2. Services Provided:
${formData.servicesInfo || 'Not specified'}

3. Target Audience:
${formData.targetAudience || 'Not specified'}

4. Preferred Domain Name:
${formData.domainName || 'Not specified'}

--- ASSETS & FEEDBACK ---

- Who is providing photos: ${formData.photos || 'Not specified'}
- Who is providing text/copy: ${formData.copywriting || 'Not specified'}

Additional Feedback/Requests:
${formData.feedback || 'None'}

Looking forward to hearing from you!`;

    window.location.href = `mailto:Shekibreal@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="flex flex-col">
      {/* Top Proposal Banner */}
      <div className="bg-brand-primary text-white py-3 px-4 text-center z-50 relative">
        <p className="text-sm font-medium">
          <span className="bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded text-[10px] uppercase font-bold mr-2">Proposal Mode</span>
          Previewing: Project Investment Options below. 
          <a href="#pricing" className="ml-2 underline font-bold hover:text-brand-accent transition-colors">Scroll to Pricing ↓</a>
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=2000" 
            alt="Nursing Home Care" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/20 backdrop-blur-sm border border-brand-primary/30 rounded-full text-brand-accent text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <Heart className="h-3 w-3 fill-current" />
              <span>Caring for your family is our passion</span>
            </motion.div>
            <h1 className="text-5xl lg:text-7xl mb-6 leading-[1.1]">
              Compassionate Care for <span className="text-brand-accent italic font-light">Every Life</span> We Touch
            </h1>
            <p className="text-lg text-slate-200 mb-8 max-w-lg leading-relaxed font-light">
              We provide a safe, engaging, and supportive daytime environment for seniors and adults with disabilities, giving families peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-secondary transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-primary/20"
              >
                <span>Request Information</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link 
                to="/services" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all text-center"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-slate-50 py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60">
            {['State Licensed', 'Medicare Certified', 'Medicaid Approved', 'Member of ADHC Association'].map((badge) => (
              <span key={badge} className="text-slate-600 font-display font-medium tracking-tight border-b-2 border-brand-primary/20">{badge}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Intro */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1000" 
                  alt="Engaging social activities" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-light rounded-3xl -z-0"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-brand-primary/10 rounded-full"></div>
              
              <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 max-w-[240px]">
                <div className="bg-brand-primary/10 p-3 rounded-full">
                  <UserCheck className="h-6 w-6 text-brand-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-display text-slate-900">100%</p>
                  <p className="text-xs text-slate-500 font-medium">Licensed Professional Staff</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Who We Are</h2>
                <h3 className="text-4xl lg:text-5xl text-slate-950 mb-6 font-display">More Than Just Care, We Provide Family</h3>
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                  At CompassionCare, we understand that finding the right care for your loved ones is one of life's most important decisions. Since 2012, we've dedicated ourselves to creating a vibrant, medical-social community where adults can thrive during the day.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-brand-light flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">State Licensed</h4>
                    <p className="text-sm text-slate-500">Fully accredited and adhering to the highest safety standards.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-brand-light flex items-center justify-center">
                    <Clock className="h-5 w-5 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Flexible Hours</h4>
                    <p className="text-sm text-slate-500">Open Monday to Friday from 7:00 AM to 6:00 PM for your convenience.</p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="inline-flex items-center gap-2 text-brand-primary font-bold hover:gap-3 transition-all group pt-4">
                <span>Learn more about our mission</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-24 bg-brand-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Our Services</h2>
            <h3 className="text-4xl text-slate-950 mb-6 font-display">Specialized Care Tailored to Every Need</h3>
            <p className="text-slate-600 font-light">We offer a holistic approach to adult day health, combining medical monitoring with social engagement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: 'Medical Monitoring', 
                desc: 'Continuous observation by registered nurses to ensure health and safety.',
                icon: ShieldCheck,
              },
              { 
                title: 'Daily Activities', 
                desc: 'Engaging social, recreational, and cognitive stimulation exercises.',
                icon: Heart,
              },
              { 
                title: 'Nutritious Meals', 
                desc: 'Balanced hot breakfasts, lunches, and snacks prepared fresh daily.',
                icon: UserCheck,
              },
              { 
                title: 'Transportation', 
                desc: 'Safe door-to-door shuttle service to and from our facility.',
                icon: Clock,
              }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="h-7 w-7 text-brand-primary" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 italic font-light">{service.desc}</p>
                <Link to="/services" className="text-brand-primary font-semibold text-xs uppercase tracking-widest flex items-center gap-2">
                  Learn more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / CTA Block */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-6">Experience the Difference</h2>
                <h3 className="text-4xl lg:text-5xl text-white mb-8 font-display leading-[1.2]">Providing Peace of Mind for Caregivers Everywhere</h3>
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                    </div>
                    <p className="text-slate-300">Social isolation relief for participants.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                    </div>
                    <p className="text-slate-300">Respite for family caregivers during the day.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                    </div>
                    <p className="text-slate-300">Cost-effective alternative to full-time home care.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="bg-brand-accent text-slate-950 px-8 py-4 rounded-full font-bold hover:brightness-110 transition-all shadow-xl shadow-brand-accent/10">
                    Contact Us Today
                  </Link>
                  <a href="tel:+18001234567" className="flex items-center gap-3 text-white font-semibold px-8 py-4 px-12 group">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span>(800) 123-4567</span>
                  </a>
                </div>
              </div>

              <div className="hidden lg:block relative">
                <div className="aspect-square bg-brand-light/5 border border-white/10 rounded-full flex items-center justify-center p-12">
                   <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-slate-800 shadow-2xl">
                     <img 
                      src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787?auto=format&fit=crop&q=80&w=800" 
                      alt="Caregiver smiling" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                   </div>
                </div>
                {/* Floating reviews / stats */}
                <div className="absolute -bottom-4 left-0 bg-white p-4 rounded-2xl shadow-2xl">
                  <div className="flex items-center gap-2 mb-1 text-yellow-400">
                    {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                  </div>
                  <p className="text-xs font-bold text-slate-900 tracking-tight italic text-neutral-500">"They treated my father like royalty."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-4">Family Testimonials</h2>
            <h3 className="text-4xl font-display">Stories of Care and Connection</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The peace of mind knowing my mother is not only safe but truly enjoying her day is priceless. The staff treats her like their own family.",
                author: "Linda M.",
                relation: "Daughter of Participant"
              },
              {
                text: "My father has improved cognitively since joining CompassionCare. The social routine and medical oversight have been a godsend for us.",
                author: "James T.",
                relation: "Son of Participant"
              },
              {
                text: "We were overwhelmed until we found this center. Now, I can work with full confidence that my husband is in professional, loving hands.",
                author: "Maria S.",
                relation: "Wife of Participant"
              }
            ].map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-[2rem] border border-white/10"
              >
                <div className="flex gap-1 text-brand-accent mb-6">
                  {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
                </div>
                <p className="text-slate-300 italic mb-8 font-light leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold text-white">{t.author}</p>
                  <p className="text-brand-accent text-xs uppercase tracking-widest">{t.relation}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simplified Pricing Section */}
      <section id="pricing" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Investment Tiers</h2>
            <h3 className="text-4xl lg:text-5xl text-slate-950 mb-6 font-display">Choose Your Growth Path</h3>
            <p className="text-slate-600 font-light leading-relaxed">
              Transparent options for your facility's digital home. No hidden fees, just high-end healthcare results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 transition-all hover:shadow-xl group flex flex-col">
              <h4 className="text-xl font-display font-bold text-slate-900 mb-2">Starter Plan</h4>
              <p className="text-3xl font-display font-bold text-brand-primary mb-6">$2,500 <span className="text-slate-400 text-xs font-normal tracking-normal uppercase">one-time</span></p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "5-Page Modern React Website",
                  "Mobile Responsive Design",
                  "Google Maps Support",
                  "Secure Contact Form"
                ].map((f) => (
                  <li key={f} className="flex gap-3 text-xs text-slate-600">
                    <Check className="h-4 w-4 text-brand-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-slate-400 italic mb-8">*Note: Domain/hosting covered by owner.</p>
              <button 
                onClick={() => handleSelectPackage('Starter Plan')}
                className="w-full py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-100 transition-all text-sm"
              >
                Choose Starter
              </button>
            </div>

            {/* Growth Plan */}
            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-brand-primary shadow-2xl shadow-brand-primary/10 relative overflow-hidden group flex flex-col">
              <div className="absolute top-0 right-0 bg-brand-primary text-white text-[8px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">Best Value</div>
              <h4 className="text-xl font-display font-bold text-slate-900 mb-2">Growth Plan</h4>
              <p className="text-3xl font-display font-bold text-brand-primary mb-2">$4,000 <span className="text-slate-400 text-xs font-normal tracking-normal uppercase">one-time</span></p>
              <p className="text-[10px] text-brand-primary font-bold uppercase tracking-widest mb-6">1-Year Hosting On Me</p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "Everything in Starter",
                  "Admin Inbox Dashboard",
                  "Advanced Google SEO",
                  "FREE 1-Year Domain",
                  "Premium Animations"
                ].map((f) => (
                  <li key={f} className="flex gap-3 text-xs text-slate-600">
                    <Check className="h-4 w-4 text-brand-primary shrink-0" />
                    <span className={f.includes('FREE') || f.includes('Admin') ? 'font-bold text-slate-800' : ''}>{f}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleSelectPackage('Growth Plan')}
                className="w-full py-3 bg-brand-primary text-white rounded-xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-brand-primary/20 text-sm"
              >
                Choose Growth
              </button>
            </div>

            {/* Complete Plan */}
            <div className="bg-slate-950 p-8 rounded-[2.5rem] border-2 border-brand-accent shadow-2xl shadow-brand-accent/10 relative overflow-hidden group flex flex-col text-white">
              <div className="absolute top-0 right-0 bg-brand-accent text-slate-900 text-[8px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">Full Automation</div>
              <h4 className="text-xl font-display font-bold mb-2">Complete</h4>
              <p className="text-3xl font-display font-bold text-brand-accent mb-6">$8,000 <span className="text-slate-500 text-xs font-normal tracking-normal uppercase">one-time</span></p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "Everything in Growth",
                  "Online Patient Scheduling",
                  "HIPAA Digital Portal",
                  "Intake Form Automation",
                  "Professional Copywriting",
                  "VIP Priority Support"
                ].map((f) => (
                  <li key={f} className="flex gap-3 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-brand-accent shrink-0" />
                    <span className={f.includes('Scheduling') || f.includes('Portal') || f.includes('Automation') ? 'font-bold text-white' : ''}>{f}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleSelectPackage('Complete Plan')}
                className="w-full py-3 bg-brand-accent text-slate-950 rounded-xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-brand-accent/20 text-sm"
              >
                Go Complete
              </button>
            </div>
          </div>

          {/* Detailed Side-by-Side Comparison */}
          <div id="compare-plans" className="mt-24 max-w-6xl mx-auto bg-slate-50 rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm">
            <div className="p-8 md:p-12 text-center border-b border-slate-200 bg-white">
              <h1 className="text-2xl font-display font-bold text-slate-900">Side-by-Side Comparison</h1>
              <p className="text-slate-500 font-light mt-2 italic">See exactly how the Growth and Enterprise plans maximize your facility's impact.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Capability</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Starter</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">Growth</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent bg-brand-accent/5">Complete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {[
                    { f: "Custom React Application", s: true, g: true, c: true },
                    { f: "Mobile Optimization", s: true, g: true, c: true },
                    { f: "Google Maps Support", s: true, g: true, c: true },
                    { f: "Admin Lead Inbox Panel", s: false, g: true, c: true },
                    { f: "FREE 1-Year Domain Setup", s: false, g: true, c: true },
                    { f: "Advanced Google SEO", s: false, g: "Standard", c: "Advanced" },
                    { f: "HIPAA-Secure Infrastructure", s: false, g: false, c: true },
                    { f: "Professional Writing", s: false, g: false, c: true },
                    { f: "Online Patient Scheduling", s: false, g: false, c: true },
                    { f: "Secure Digital Portal", s: false, g: false, c: true },
                    { f: "Priority Support", s: "Standard", g: "Priority", c: "24/7 VIP" }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-100/50 transition-colors">
                      <td className="p-6 font-medium text-slate-900">{row.f}</td>
                      <td className="p-6 text-slate-500">{typeof row.s === 'boolean' ? (row.s ? '✓' : '—') : row.s}</td>
                      <td className="p-6 font-bold text-brand-primary">{typeof row.g === 'boolean' ? (row.g ? '✓' : '—') : row.g}</td>
                      <td className="p-6 font-bold text-brand-accent bg-brand-accent/5">{typeof row.c === 'boolean' ? (row.c ? '✓' : '—') : row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Selection Modal Overlay */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlan(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <button 
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-6 right-6 text-slate-400 hover:text-slate-900"
                >
                  <X />
                </button>
                <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="text-brand-primary" />
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-2">Great Choice!</h3>
                <p className="text-slate-500 mb-8 font-light">You've selected the <span className="font-bold text-brand-primary">{selectedPlan}</span>. To help me build the perfect site, please share some details about your vision:</p>
                
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar pb-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">1. Your Practice & Mission</label>
                    <textarea 
                      value={formData.practiceDetails}
                      onChange={(e) => setFormData({...formData, practiceDetails: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none h-24 resize-none"
                      placeholder="Tell me about your facility, your mission, and what makes you unique..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">2. What services do you provide?</label>
                    <textarea 
                      value={formData.servicesInfo}
                      onChange={(e) => setFormData({...formData, servicesInfo: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none h-24 resize-none"
                      placeholder="Medical oversight? Social activities? Specialized Alzheimer's care? Therapy?"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">3. Preferred Domain Name</label>
                      <input 
                        type="text"
                        value={formData.domainName}
                        onChange={(e) => setFormData({...formData, domainName: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                        placeholder="e.g. compassioncare.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">4. Target Audience</label>
                      <input 
                        type="text"
                        value={formData.targetAudience}
                        onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                        placeholder="e.g. Families of Veterans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">5. Who is providing the photos?</label>
                    <select 
                      value={formData.photos}
                      onChange={(e) => setFormData({...formData, photos: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                    >
                      <option value="">Select option...</option>
                      <option value="I will provide professional photos">I will provide photos</option>
                      <option value="We need to schedule a photoshoot">We need to schedule a shoot</option>
                      <option value="Use high-end stock photos for now">Use high-end stock photos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">6. Who is providing the website text?</label>
                    <select 
                      value={formData.copywriting}
                      onChange={(e) => setFormData({...formData, copywriting: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none"
                    >
                      <option value="">Select option...</option>
                      <option value="I have the content ready">I have the content ready</option>
                      <option value="I need you to handle the professional writing">I need you to handle writing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">Any specific design requests?</label>
                    <textarea 
                      value={formData.feedback}
                      onChange={(e) => setFormData({...formData, feedback: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary outline-none h-20 resize-none"
                      placeholder="Colors, vibes, or competitors you like..."
                    />
                  </div>

                  <button 
                    onClick={handleSendEmail}
                    disabled={!formData.photos || !formData.copywriting || !formData.practiceDetails}
                    className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-brand-primary/20 disabled:opacity-50 disabled:scale-100"
                  >
                    Confirm Selection & Email Shekib
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

