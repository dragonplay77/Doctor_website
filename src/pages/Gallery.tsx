export default function Gallery() {
  const images = [
    { url: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=800", title: "Joyful Activities" },
    { url: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800", title: "Social Interaction" },
    { url: "https://images.unsplash.com/photo-1576765607924-3f7b8410a787?auto=format&fit=crop&q=80&w=800", title: "Professional Support" },
    { url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800", title: "Clean Facility" },
    { url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800", title: "Medical Oversight" },
    { url: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=800", title: "Communal Dining" },
    { url: "https://images.unsplash.com/photo-1571053748283-50e87eb26eb3?auto=format&fit=crop&q=80&w=800", title: "Morning Exercise" },
    { url: "https://images.unsplash.com/photo-1513159446162-54eb8bdaa79b?auto=format&fit=crop&q=80&w=800", title: "Happy Gatherings" },
    { url: "https://images.unsplash.com/photo-1540339832862-47455914d68b?auto=format&fit=crop&q=80&w=800", title: "Caregiver Support" }
  ];

  return (
    <div className="pt-24 bg-white min-h-screen font-light">
      <section className="py-20 px-4 bg-brand-light">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Gallery</h2>
          <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6 tracking-tight">Glimpse Into Daily Life</h1>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Experience the vibrant, joyful, and safe environment we've cultivated for our participants.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((img, i) => (
              <div key={i} className="break-inside-avoid relative group rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <p className="text-white font-display text-xl font-semibold tracking-tight">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
