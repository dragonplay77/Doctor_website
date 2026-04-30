import { Stethoscope, Users, Utensils, Bus, ClipboardCheck, Brain } from 'lucide-react';

const services = [
  {
    title: "Medical Monitoring",
    icon: Stethoscope,
    desc: "Our registered nurses provide continuous clinical oversight, medication management, and health screenings. We work closely with primary care physicians to ensure care continuity.",
    features: ["Vital signs tracking", "Medication administration", "Glucose monitoring", "Wound care support"]
  },
  {
    title: "Daily Social Activities",
    icon: Brain,
    desc: "We offer a rotating schedule of engaging activities designed to stimulate cognitive function and social interaction. From art therapy to group exercises.",
    features: ["Cognitive puzzles", "Arts & crafts", "Group bingo & games", "Local guest performers"]
  },
  {
    title: "Nutritious Meals",
    icon: Utensils,
    desc: "Balanced nutrition is key to healthy aging. We provide delicious, heart-healthy meals supervised by staff, accommodating most special dietary restrictions.",
    features: ["Hot cooked breakfast", "Catered lunch", "Afternoon snacks", "Hydration programs"]
  },
  {
    title: "Safe Transportation",
    icon: Bus,
    desc: "Our ADA-compliant shuttle service provides door-to-door transportation, ensuring that participants can get to our center safely and comfortably.",
    features: ["Wheelchair accessible", "Safety-trained drivers", "Flexible pick-up times", "Fully insured fleet"]
  },
  {
    title: "Personal Care",
    icon: ClipboardCheck,
    desc: "We provide assistance with activities of daily living (ADLs), ensuring every participant feels dignified and comfortable throughout the day.",
    features: ["Grooming assistance", "Mobility support", "Incontinence care", "Dressing help"]
  },
  {
    title: "Therapeutic Support",
    icon: Users,
    desc: "We facilitate access to physical and occupational therapy sessions within our center, helping participants maintain their independence.",
    features: ["Exercise programs", "Walking clubs", "Fall prevention", "Strength training"]
  }
];

export default function Services() {
  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* Header */}
      <section className="bg-slate-900 py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=2000" alt="Medical theme" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-4">Our Services</h2>
          <h1 className="text-4xl lg:text-6xl font-display text-white mb-6">Comprehensive Care Solutions</h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            From medical oversight to social engagement, we provide everything needed for a fulfilling and safe daytime experience.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((s, i) => (
              <div key={i} className="flex flex-col h-full bg-slate-50 border border-slate-100 p-10 rounded-[3rem] hover:bg-white hover:shadow-2xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                  <s.icon className="h-8 w-8 text-brand-primary" />
                </div>
                <h3 className="text-2xl font-display font-semibold mb-4 text-slate-900">{s.title}</h3>
                <p className="text-slate-500 font-light italic leading-relaxed mb-8 flex-grow">
                  {s.desc}
                </p>
                <div className="space-y-3 pt-6 border-t border-slate-200">
                  {s.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Process */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">How to Join</h2>
            <h3 className="text-4xl font-display text-slate-900 mb-6">Your Journey to Quality Care</h3>
            <p className="text-slate-500 max-w-xl mx-auto font-light">We make the enrollment process simple and supportive for families.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-brand-primary/10 -z-0"></div>
            {[
              { step: "01", title: "Initial Inquiry", desc: "Call us or fill out our online form to schedule a free clinical phone screening." },
              { step: "02", title: "In-Person Tour", desc: "Visit our facility, meet the staff, and see our daily programming in action." },
              { step: "03", title: "Medical Intake", desc: "Our RN performs a health assessment and reviews your physician's records." },
              { step: "04", title: "First Day", desc: "Welcome! Your loved one joins our community and begins their journey." }
            ].map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-brand-primary text-white flex items-center justify-center text-2xl font-bold font-display shadow-xl shadow-brand-primary/20 mb-6">
                  {s.step}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h4>
                <p className="text-sm text-slate-500 font-light italic">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Info */}
      <section className="py-24 px-4 bg-brand-light/30 border-y border-brand-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-display mb-6">Accepted Insurance & Payment</h3>
          <p className="text-slate-600 mb-10 leading-relaxed font-light italic">
            We work with a variety of payment options to ensure our services are accessible to as many families as possible. Our intake specialists can help you navigate the process.
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 grayscale opacity-60">
            <span className="font-bold text-slate-400">Medicare Certified</span>
            <span className="font-bold text-slate-400">Medicaid Approved</span>
            <span className="font-bold text-slate-400">Private Pay</span>
            <span className="font-bold text-slate-400">MLTC Plans</span>
          </div>
        </div>
      </section>
    </div>
  );
}
