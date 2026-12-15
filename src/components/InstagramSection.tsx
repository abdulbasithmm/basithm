import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, ArrowUpRight, Heart, X, ZoomIn } from 'lucide-react';

import feedImg1 from '../assets/images/regenerated_image_1787064432160.jpg';
import feedImg2 from '../assets/images/regenerated_image_1787064416778.jpg';
import feedImg3 from '../assets/images/regenerated_image_1787064412985.jpg';
import feedImg4 from '../assets/images/regenerated_image_1787064418336.jpg';
import feedImg5 from '../assets/images/regenerated_image_1787064422197.jpg';
import feedImg6 from '../assets/images/regenerated_image_1787064427280.jpg';
import feedImg7 from '../assets/images/regenerated_image_1787064429189.jpg';
import feedImg8 from '../assets/images/regenerated_image_1787064430748.jpg';

export const InstagramSection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const feedItems = [
    { id: 1, image: feedImg1, likes: '1.4k' },
    { id: 2, image: feedImg2, likes: '2.1k' },
    { id: 3, image: feedImg3, likes: '980' },
    { id: 4, image: feedImg4, likes: '3.5k' },
    { id: 5, image: feedImg5, likes: '1.8k' },
    { id: 6, image: feedImg6, likes: '2.4k' },
    { id: 7, image: feedImg7, likes: '3.1k' },
    { id: 8, image: feedImg8, likes: '1.9k' },
  ];

  const marqueeList = [...feedItems, ...feedItems];

  return (
    <section
      id="social"
      className="scroll-snap-section snap-start scroll-mt-16 relative z-10 w-full py-12 lg:py-16 overflow-x-clip"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4"
      >
        <div>
          <div className="flex items-center space-x-2 text-[#C6DF6F] text-xs font-medium mb-1.5">
            <Instagram className="w-3.5 h-3.5" />
            <span>Social Feed</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F5F3] tracking-tight">
            Follow <span className="text-[#F0DB73]">@baz_ith_m2</span> on Instagram
          </h2>
        </div>

        <a
          href="https://www.instagram.com/baz_ith_m2/"
          target="_blank"
          rel="me noopener noreferrer"
          className="btn-outline-pill px-5 py-2.5 text-xs font-medium flex items-center space-x-2 cursor-pointer group whitespace-nowrap shrink-0"
        >
          <span>Follow Instagram</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C6DF6F] group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>

      {/* Marquee Ticker */}
      <div className="w-full overflow-hidden py-2">
        <div className="animate-marquee flex gap-4 sm:gap-5">
          {marqueeList.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImage(item.image)}
              className="w-52 sm:w-60 h-64 sm:h-72 flex-shrink-0 rounded-[20px] overflow-hidden relative group bg-[#1C1D1B] border border-white/[0.07] hover:border-[#C6DF6F]/55 transition-all duration-300 block hover:-translate-y-1.5 shadow-lg text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C6DF6F]/50"
            >
              <img
                src={item.image}
                alt={`Graphic design work ${item.id} by Abdul Basith MM`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Zoom Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-5 h-5 text-[#F0DB73]" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-left">
                <div className="flex items-center space-x-1.5 text-[11px] text-[#C6DF6F] font-semibold tabular-nums">
                  <Heart className="w-3 h-3 fill-[#C6DF6F]" />
                  <span>{item.likes}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal via Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedImage(null)}
                data-lenis-prevent
                className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl cursor-pointer"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl max-h-[92vh] w-full flex flex-col items-center cursor-default z-[1000000]"
                >
                  <div className="w-full flex items-center justify-between pb-3 px-1">
                    <a
                      href="https://www.instagram.com/baz_ith_m2/"
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center space-x-2 text-xs font-semibold text-[#C6C6C1] hover:text-white transition-colors bg-white/10 hover:bg-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-lg"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#F0DB73]" />
                      <span>@baz_ith_m2</span>
                      <ArrowUpRight className="w-3 h-3 text-[#C6DF6F]" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedImage(null)}
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#C6DF6F] hover:text-[#141513] text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md border border-white/25"
                      aria-label="Close image popup"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-[#151514] max-h-[82vh] flex items-center justify-center">
                    <img
                      src={selectedImage}
                      alt="Portfolio Social Feed Highlight"
                      referrerPolicy="no-referrer"
                      className="w-auto h-auto max-h-[82vh] max-w-full object-contain rounded-2xl"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
