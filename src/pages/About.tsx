import { motion } from 'motion/react';
import { Target, Heart, ShieldCheck } from 'lucide-react';
import aboutImage from '../assets/images/about_image_1779013714703.png';

export default function About() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl"
          >
            About Sadet Adult Day Care
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Providing a warm, welcoming, and safe environment for adults while offering peace of mind to their caregivers.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src={aboutImage} 
              alt="Caregiver assisting an elderly person" 
              className="w-full h-[300px] sm:h-[400px] object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-slate-900">Our Purpose</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Sadet Adult Day Care was founded with a singular purpose: to provide high-quality daytime care and supervision for adults in our community. We understand the physical and emotional demands placed on family caregivers.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              By offering a safe, engaging, and medically supervised environment during the day, we give family members the vital relief they need while ensuring their loved ones receive the care and socialization they deserve.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "To deliver exceptional daytime support that enriches the lives of our attendees through community, health, and joy."
            },
            {
              icon: Heart,
              title: "Our Values",
              desc: "Compassion, dignity, and respect form the foundation of every interaction at our center."
            },
            {
              icon: ShieldCheck,
              title: "Our Guarantee",
              desc: "A secure and supervised environment where safety and well-being are always our top priorities."
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center"
            >
              <div className="mx-auto h-16 w-16 bg-sky-50 rounded-full flex items-center justify-center mb-6">
                <item.icon className="h-8 w-8 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
