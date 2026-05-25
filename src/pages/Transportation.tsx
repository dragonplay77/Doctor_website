import { motion } from 'motion/react';
import { Bus, Map, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Transportation() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl"
          >
            Transportation Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Reliable and safe transit to and from our day care center.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-sky-100 shadow-sm relative overflow-hidden"
          >
            <div className="h-12 w-12 bg-sky-100 rounded-2xl flex items-center justify-center mb-6">
              <Bus className="h-6 w-6 text-sky-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Pickup & Drop-off</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Transportation is provided during our regular opening and closing hours. We coordinate with families to ensure safe, timely arrival and departure for all attendees.
            </p>
            <div className="flex items-center gap-3 text-sm font-semibold text-sky-800 bg-sky-50 px-4 py-3 rounded-lg w-fit">
              <Clock className="h-5 w-5" />
              Hours: 8:00 AM – 4:30 PM
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm"
          >
            <div className="h-12 w-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
              <Map className="h-6 w-6 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Area</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Our transportation vehicles serve families and patients within an approximate <strong>20-mile radius</strong> of the daycare center located on Bardstown Road, Louisville.
            </p>
            <p className="text-slate-500 text-sm italic">
              Please contact us to verify if your specific location falls within our standard routes.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-amber-50 rounded-2xl p-6 md:p-8 flex items-start gap-4 border border-amber-100 mb-16"
        >
          <div className="shrink-0 mt-1">
            <AlertCircle className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Outside Normal Hours</h3>
            <p className="text-slate-700 leading-relaxed">
              Clients needing transportation outside of our normal pickup and drop-off times must arrange for their own transportation. We are happy to accommodate family members or alternative transit services during operational hours.
            </p>
          </div>
        </motion.div>

        <div className="text-center">
          <p className="text-slate-600 mb-6">To set up transportation or check your address, please get in touch.</p>
          <Link 
            to="/contact" 
            className="inline-flex rounded-full bg-sky-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-sky-700 transition-colors"
          >
            Contact to Arrange Transport
          </Link>
        </div>
      </div>
    </div>
  );
}
