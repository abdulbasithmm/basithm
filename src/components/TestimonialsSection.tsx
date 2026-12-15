import React from 'react';
import { motion } from 'motion/react';
import { clientStories } from '../data';
import art1 from '../assets/images/regenerated_image_1787064418336.jpg';
import art2 from '../assets/images/regenerated_image_1787064422197.jpg';
import art3 from '../assets/images/regenerated_image_1787064427280.jpg';

const storyArtworks = [art1, art2, art3];

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="scroll-snap-section snap-start scroll-mt-16 relative z-10 w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto overflow-x-clip select-none"
    >
      {/* Subtle Warm Gold & Sage Ambient Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[480px] h-[360px] bg-gradient-to-l from-[#5F8F8B]/12 via-[#C6DF6F]/8 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Reference Split: Left Editorial Heading + Right Protruding-Avatar Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 space-y-4"
        >
          <div className="text-xs font-medium text-[#C6DF6F] tracking-wide">
            Testimonials
          </div>

          <h2
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#F5F5F3] tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Top Client <br />
            Stories.
          </h2>

          <p className="text-[#9C9C97] text-sm leading-relaxed max-w-xs">
            Hear from creative founders, directors, and producers who have partnered with Abdul Basith MM on visual campaigns.
          </p>
        </motion.div>

        {/* Right Column: Cards with Protruding Circular Avatar & Bottom Artwork Strip */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {clientStories.map((story, idx) => {
            const initials = story.author
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[24px] bg-[#1D1E1C] border border-white/[0.07] hover:border-[#C6DF6F]/40 pt-10 pb-3 px-3 flex flex-col justify-between transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.45)] group"
              >
                {/* Protruding Circular Avatar at Top Center */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full p-0.5 bg-[#151514] border-2 border-[#2E302C] shadow-lg">
                  <div
                    className={`w-full h-full rounded-full bg-gradient-to-br ${story.avatarBg} flex items-center justify-center font-heading font-bold text-sm text-[#141513]`}
                  >
                    {initials}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="px-3 text-center space-y-2 mb-4">
                  <div className="text-[#E9A36B] font-heading font-bold text-lg leading-none">
                    &ldquo;
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#F5F5F3]">
                    {story.author}
                  </h3>
                  <div className="text-[11px] text-[#8E8E88]">
                    {story.role} · {story.company}
                  </div>
                  <p className="text-xs text-[#C6C6C1] leading-relaxed line-clamp-3 pt-1">
                    {story.quote}
                  </p>
                </div>

                {/* Bottom Rounded Artwork Strip matching reference cards */}
                <div className="w-full h-28 rounded-[16px] overflow-hidden bg-[#151514] relative">
                  <img
                    src={storyArtworks[idx % storyArtworks.length]}
                    alt={`${story.company} creative project showcase for ${story.author}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
