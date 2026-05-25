import { motion } from 'motion/react';
import { Activity, Coffee, Stethoscope, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl"
          >
            Services Offered
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Comprehensive daytime care designed to enrich lives and support overall health.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            {
              icon: Activity,
              title: "Social Activities",
              desc: "We provide a variety of stimulating activities tailored to various cognitive and physical levels. Group games, arts and crafts, music, and gentle exercises help everyone stay active and engaged.",
              color: "text-rose-600",
              bg: "bg-rose-50"
            },
            {
              icon: Coffee,
              title: "Meals & Supervision",
              desc: "Nutritious meals and snacks are provided to meet daily dietary requirements. Our staff offers continuous supervision in a highly secure environment, assisting with daily needs.",
              color: "text-amber-600",
              bg: "bg-amber-50"
            },
            {
              icon: Stethoscope,
              title: "Basic Health Services",
              desc: "Our trained professionals monitor general wellness, including routine blood pressure checks, medication reminders, and observing changes in physical or mental health.",
              color: "text-emerald-600",
              bg: "bg-emerald-50"
            },
            {
              icon: Wallet,
              title: "Payment Methods",
              desc: "To make our services as accessible as possible, Sadet Adult Day Care accepts multiple payment options including Private Pay and Medicaid. Please contact us to discuss eligibility.",
              color: "text-sky-600",
              bg: "bg-sky-50"
            }
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`h-14 w-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6`}>
                <service.icon className={`h-7 w-7 ${service.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-sky-900 rounded-[2.5rem] p-10 text-center text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Have Questions About Medicaid?</h2>
            <p className="text-sky-100 max-w-2xl mx-auto mb-8 text-lg">
              Our team is happy to help you understand your options and guide you through the enrollment and eligibility process.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-bold text-sky-900 hover:bg-sky-50 transition-colors"
            >
              Contact Us Today
            </Link>
          </div>
          {/* Decorative background circle */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-800 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-sky-800 rounded-full blur-3xl opacity-50"></div>
        </motion.div>
      </div>
    </div>
  );
}
