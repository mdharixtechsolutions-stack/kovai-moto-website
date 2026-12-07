import { useState } from 'react';
import { Maximize2, X, Camera } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: string;
}

export function CinematicGallery() {
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      title: 'KMB Kovai Motobikes Showroom Floor',
      category: 'Showroom Interior',
      image: '/images/kmb_showroom_interior.jpg',
      aspect: 'col-span-1 md:col-span-2 row-span-2 aspect-[16/10]',
    },
    {
      id: 'gal-2',
      title: 'Honda Activa 6G Premium Family Scooter',
      category: 'Family Scooters',
      image: '/images/family_scooter_hero.jpg',
      aspect: 'col-span-1 aspect-[4/3]',
    },
    {
      id: 'gal-3',
      title: 'TVS Jupiter 125 Zyada Boot Space',
      category: 'Family Scooters',
      image: '/images/tvs_jupiter_scooter.jpg',
      aspect: 'col-span-1 aspect-[4/3]',
    },
    {
      id: 'gal-4',
      title: 'TVS iQube Smart Electric EV Zone',
      category: 'Electric Mobility',
      image: '/images/tvs_iqube_electric.jpg',
      aspect: 'col-span-1 md:col-span-2 aspect-[16/9]',
    },
    {
      id: 'gal-5',
      title: 'Hero Splendor Plus XTEC 70+ kmpl Legend',
      category: 'Mileage Commuters',
      image: '/images/hero_splendor_commuter.jpg',
      aspect: 'col-span-1 aspect-[4/3]',
    },
  ];

  return (
    <section className="py-24 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <Camera className="w-3.5 h-3.5 text-[#C62828]" />
              <span>Showroom &amp; Vehicle Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Showroom &amp; Scooter Gallery
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Glimpses of our vibrant Coimbatore multi-brand showroom, ready-delivery fleet of family scooters, and commuter motorcycles.
          </p>
        </div>

        {/* Dynamic Bento Style Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className={`group relative overflow-hidden rounded-lg bg-[#F4F4F5] cursor-pointer border border-[#E5E5E5] hover:border-[#D4D4D8] transition-all duration-300 shadow-xs hover:shadow-md ${item.aspect}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              {/* Text & Action on hover */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="self-end opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-8 h-8 rounded-full bg-[#C62828] text-white flex items-center justify-center shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white bg-[#C62828] px-2 py-0.5 rounded shadow-xs">
                    {item.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white font-heading mt-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setActiveLightbox(null)}
        >
          <button
            onClick={() => setActiveLightbox(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white text-[#111111] hover:bg-[#C62828] hover:text-white transition-colors focus-visible:outline-none shadow-lg"
            aria-label="Close image lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightbox.image}
              alt={activeLightbox.title}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg border border-white/20 shadow-2xl"
            />
            <div className="mt-4 text-center">
              <span className="text-xs uppercase tracking-widest text-[#F87171] font-semibold">
                {activeLightbox.category}
              </span>
              <h3 className="text-lg font-bold text-white font-heading mt-0.5">
                {activeLightbox.title}
              </h3>
              <p className="text-xs text-[#D4D4D8] mt-1">
                KMB Kovai Motobikes Official Visual Asset · Coimbatore, Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
