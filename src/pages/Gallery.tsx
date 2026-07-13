import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/mockData';
import { Camera, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Campus', 'Events', 'Sports', 'Cultural', 'Science', 'Annual'];

  // Filter gallery images
  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-schoolBlue to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold flex items-center justify-center">
            <Camera className="mr-3 text-schoolYellow shrink-0" size={32} />
            Campus Gallery
          </h1>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            Browse through snaps of our scientific assemblies, cultural theater events, sports heats, and state-of-the-art facilities.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-schoolCoral border-schoolCoral text-white shadow-md'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {cat === 'All' ? 'All Activities' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredImages.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            No gallery snapshots matching category details.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => openLightbox(idx)}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm cursor-pointer relative group aspect-video hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Image */}
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Cover Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
                  <span className="self-start text-[9px] bg-white/25 border border-white/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider backdrop-blur-sm">
                    {img.category}
                  </span>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold leading-relaxed text-slate-200">
                      {img.caption}
                    </p>
                    <span className="text-[10px] text-schoolYellow font-bold uppercase flex items-center">
                      <Eye size={12} className="mr-1" /> View High Res
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredImages[lightboxIndex] && (
        <div
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/25 border border-white/10 rounded-xl text-white transition-colors"
          >
            <X size={22} />
          </button>

          {/* Carousel Stage */}
          <div className="relative max-w-4xl w-full flex items-center justify-center max-h-[75vh]">
            {/* Prev Trigger */}
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-4 p-3 bg-white/10 hover:bg-white/25 border border-white/10 rounded-full text-white transition-colors z-10"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Photo Screen */}
            <img
              src={filteredImages[lightboxIndex].url}
              alt={filteredImages[lightboxIndex].caption}
              className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next Trigger */}
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-4 p-3 bg-white/10 hover:bg-white/25 border border-white/10 rounded-full text-white transition-colors z-10"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Caption Details Footer */}
          <div
            className="max-w-2xl text-center space-y-2 mt-4 text-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[10px] bg-schoolCoral text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {filteredImages[lightboxIndex].category}
            </span>
            <p className="text-sm font-semibold text-slate-200">
              {filteredImages[lightboxIndex].caption}
            </p>
            <p className="text-[10px] text-slate-500 font-bold">
              Image {lightboxIndex + 1} of {filteredImages.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
