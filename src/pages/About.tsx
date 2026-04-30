import { Shield, Users, Heart, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-brand-light py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">About Us</h2>
          <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">Our Journey of Compassion</h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Founded on the personal experience of our owners, CompassionCare was created to bridge the gap in quality adult day services.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden">
                <Shield className="absolute top-10 right-10 h-24 w-24 text-white/5" />
                <h3 className="text-2xl font-display mb-4">Our Mission</h3>
                <p className="text-slate-400 leading-relaxed font-light">
                  To provide an exceptional daytime environment that fosters independence, enhances quality of life, and promotes well-being for participants while providing essential support and respite for their families.
                </p>
              </div>
              <div className="p-10 border border-slate-100 bg-slate-50 rounded-[3rem]">
                <h3 className="text-2xl font-display mb-4 text-slate-900">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed font-light">
                  To be the region's leading and most trusted Adult Day Health Center, known for our innovative approach to medical care and social engagement.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-display text-slate-900">Our Core Values</h3>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: "Dignity", desc: "We treat every individual with the utmost respect and honor their life experiences." },
                  { title: "Safety", desc: "Our environment is designed for security, ensuring every participant is protected." },
                  { title: "Engagement", desc: "We believe a sharp mind and an active body are key to a fulfilling life." },
                  { title: "Compassion", desc: "Care is delivered with heart, empathy, and genuine kindness." }
                ].map((val, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 text-brand-primary">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{val.title}</h4>
                      <p className="text-slate-500 text-sm font-light italic">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display mb-4">Meet Our Professional Team</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-light italic">
              Our team consists of registered nurses, social workers, activity coordinators, and caring aids dedicated to your family.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Dr. Sarah Johnson", role: "Medical Director", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400" },
              { name: "Robert Wilson", role: "Licensed Social Worker", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400" },
              { name: "Maria Garcia", role: "Head Registered Nurse", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400" },
              { name: "David Chen", role: "Activity Coordinator", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
            ].map((staff, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all">
                  <img src={staff.img} alt={staff.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-bold text-slate-900">{staff.name}</h4>
                <p className="text-sm text-brand-primary font-medium">{staff.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation Row */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-40">
             <div className="flex items-center gap-3 text-slate-900">
               <Shield className="h-8 w-8 text-brand-primary shrink-0" />
               <span className="font-display font-bold tracking-tight text-xl uppercase">State Accredited</span>
             </div>
             <div className="flex items-center gap-3 text-slate-900">
               <Heart className="h-8 w-8 text-brand-primary shrink-0" />
               <span className="font-display font-bold tracking-tight text-xl uppercase">Dementia Certified</span>
             </div>
             <div className="flex items-center gap-3 text-slate-900">
               <Users className="h-8 w-8 text-brand-primary shrink-0" />
               <span className="font-display font-bold tracking-tight text-xl uppercase">HIPAA Compliant</span>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
