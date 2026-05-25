import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, Users, Clock, ShieldCheck, Phone, Mail } from 'lucide-react';
import heroImage from '../assets/images/hero_image_1779013696146.png';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-sky-900 text-white">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Caregivers and patients"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-900 via-sky-900/80 to-transparent"></div>
        </div>
        
        <div className="container relative mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-balance"
            >
              A Place for Care, Community, & Peace of Mind
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-xl text-sky-100 max-w-xl leading-relaxed"
            >
              Sadet Adult Day Care provides engaging daytime care and health monitoring in a safe environment, offering caregivers essential daily relief.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex rounded-full bg-white px-8 py-3.5 text-base font-semibold text-sky-900 shadow-sm hover:bg-sky-50 transition-colors"
              >
                Schedule a Visit
              </Link>
              <Link
                to="/services"
                className="inline-flex rounded-full bg-sky-800 px-8 py-3.5 text-base font-semibold text-white hover:bg-sky-700 transition-colors border border-sky-700"
              >
                Our Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features/Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why Choose Sadet?</h2>
            <p className="mt-4 text-lg text-slate-600">
              We focus on the well-being of our attendees and support for their families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassionate Care",
                desc: "Our trained staff treats every adult with dignity, respect, and warmth."
              },
              {
                icon: Users,
                title: "Social Activities",
                desc: "Engaging daily activities, meals, and events to foster a strong community."
              },
              {
                icon: ShieldCheck,
                title: "Health Monitoring",
                desc: "Basic wellness supervision including blood pressure checks and medication reminders."
              },
              {
                icon: Clock,
                title: "Caregiver Relief",
                desc: "Dependable care from 8:00 AM to 4:30 PM, giving family members peace of mind."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-slate-50 p-8 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="h-12 w-12 rounded-xl bg-sky-100 flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-sky-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-sky-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center bg-white rounded-[2.5rem] p-10 md:p-16 shadow-xl shadow-sky-900/5 border border-sky-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Interested in learning more?</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
              We accept both Private Pay and Medicaid. Contact us today to learn more about our facility, services, and how we can support your family.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:5022249546" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-sky-600 px-8 py-4 text-lg font-bold text-white shadow-md hover:bg-sky-700 transition">
                <Phone className="h-5 w-5" />
                Call or Text (502) 224-9546
              </a>
              <Link to="/contact" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 transition">
                <Mail className="h-5 w-5" />
                Email Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
