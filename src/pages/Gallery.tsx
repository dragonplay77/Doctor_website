import { motion } from 'motion/react';
import gallery1 from '../assets/images/gallery_1_1779013731214.png';
import gallery2 from '../assets/images/gallery_2_1779013745820.png';
import gallery3 from '../assets/images/gallery_3_1779013761008.png';
import gallery4 from '../assets/images/gallery_4_1779013777804.png';
import gallery5 from '../assets/images/gallery_5_1779013793655.png';
import gallery6 from '../assets/images/gallery_6_1779013810275.png';

const photos = [
  {
    url: gallery1,
    caption: "Compassionate caregivers offering a helping hand."
  },
  {
    url: gallery2,
    caption: "Creative arts & crafts to keep minds engaged."
  },
  {
    url: gallery3,
    caption: "A joyful and active social community."
  },
  {
    url: gallery4,
    caption: "Group games and social gatherings."
  },
  {
    url: gallery5,
    caption: "Personalized medical attention and monitoring."
  },
  {
    url: gallery6,
    caption: "Nutritious meals provided in a warm setting."
  }
];

export default function Gallery() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl"
          >
            Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            A glimpse into the daily life, activities, and supportive environment at Sadet Adult Day Care.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-square bg-slate-200"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="p-6 text-white font-medium">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
