import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Phone,
  Share2,
  Globe,
  Instagram,
  Linkedin,
  MapPin,
  Check,
} from 'lucide-react';
import { smoothScrollTo } from '../utils/lenis';
import { personalBio } from '../data';
import heroPortrait from '../assets/images/hero_portrait_suit_1785661247796.jpg';
import thumb1 from '../assets/images/regenerated_image_1787064430748.jpg';
import thumb2 from '../assets/images/regenerated_image_1787064432160.jpg';
import thumb3 from '../assets/images/regenerated_image_1787064416778.jpg';
import thumb4 from '../assets/images/regenerated_image_1787064429189.jpg';
import thumb5 from '../assets/images/card_thumbnail_1785587040638.jpg';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const ElongatedArrow = () => (
  <svg
    viewBox="0 0 36 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-3 text-current transition-transform duration-200 group-hover:translate-x-1"
  >
    <path
      d="M1 6H34M34 6L29.5 1.5M34 6L29.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CircularStampBadge = () => (
  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center select-none pointer-events-none">
    <svg
      viewBox="0 0 120 120"
      className="w-full h-full animate-spin-slow text-[#F5F5F3]/85"
    >
      <defs>
        <path
          id="heroStampCircle"
          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
        />
      </defs>
      <text className="fill-current text-[10.5px] font-semibold tracking-[0.23em] uppercase">
        <textPath href="#heroStampCircle" startOffset="0%">
          BASITH FRAMES • DESIGN &amp; MOTION •
        </textPath>
      </text>
    </svg>
    <div className="absolute w-2.5 h-2.5 rounded-full bg-[#F5F5F3] shadow-[0_0_12px_rgba(240,219,115,0.8)]" />
  </div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted }) => {
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const collaboratorThumbs = [
    { src: thumb1, alt: 'Editorial portfolio design' },
    { src: thumb2, alt: '3D key art poster' },
    { src: thumb3, alt: 'Calligraphy invitation artwork' },
    { src: thumb4, alt: 'Film key art poster' },
    { src: thumb5, alt: 'Stage silhouette visual' },
  ];

  const handleShareProfile = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareData = {
      title: 'Abdul Basith MM – Entrepreneur, Businessman & Graphic Designer',
      text: 'Abdul Basith MM (Abdul Basith) — Entrepreneur, Businessman, Graphic Designer, Motion Graphics Artist, Video Editor, UI Designer & Web Developer.',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2000);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <section
      id="hero"
      aria-label="Abdul Basith MM Overview"
      className="snap-start scroll-mt-0 relative w-full pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto overflow-x-clip"
    >
      {/* Organic Ambient Background Glows */}
      <div className="absolute -top-10 right-[12%] w-[420px] sm:w-[540px] h-[420px] bg-gradient-to-br from-[#F0DB73]/18 via-[#C6DF6F]/12 to-[#5F8F8B]/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-24 w-[360px] h-[360px] bg-[#687A52]/12 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Split Hero Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Extra-Bold Name + Semi-Bold Roles + Overview + Show More */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-5 text-left z-10"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-[#C6DF6F] tracking-wide">
            <span>Entrepreneur</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>Businessman</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>Graphic Designer</span>
          </div>

          <h1
            className="font-heading font-extrabold text-[#F5F5F3] tracking-tight leading-[1.05]"
            style={{
              fontSize: 'clamp(2.55rem, 5vw, 4.4rem)',
              textWrap: 'balance',
            }}
          >
            <span className="font-extrabold">Abdul</span>{' '}
            <span className="font-extrabold bg-gradient-to-r from-[#F0DB73] via-[#C6DF6F] to-[#87D67C] bg-clip-text text-transparent">
              Basith
            </span>{' '}
            <span className="font-extrabold">MM</span>
            <span className="text-[#C6DF6F]">.</span>
          </h1>

          {/* Verified Profile Summary */}
          <p className="text-[#C6C6C1] text-sm sm:text-base leading-relaxed max-w-xl font-normal">
            <strong className="font-extrabold text-[#F5F5F3]">Abdul Basith MM</strong> is an{' '}
            <strong className="font-semibold text-[#F0DB73]">
              entrepreneur, businessman, and graphic designer
            </strong>{' '}
            from <strong className="font-semibold text-[#F5F5F3]">Kerala, India</strong>, interested in business, creative design, technology, and digital innovation.
          </p>

          {/* Expandable Profile Details ("Show more" Overview Drawer) */}
          <div className="pt-0.5 max-w-xl">
            <button
              type="button"
              onClick={() => setShowMoreDetails((prev) => !prev)}
              aria-expanded={showMoreDetails}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#C6DF6F] hover:text-[#F0DB73] transition-colors cursor-pointer py-1"
            >
              <span>{showMoreDetails ? 'Show less details' : 'Show more details'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showMoreDetails ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {showMoreDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-2xl bg-[#1C1D1B] border border-white/[0.08] p-4 sm:p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[#8E8E88] block">Full Name</span>
                        <span className="font-extrabold text-[#F5F5F3]">Abdul Basith MM</span>
                      </div>
                      <div>
                        <span className="text-[#8E8E88] block">Also Known As</span>
                        <span className="font-semibold text-[#F0DB73]">Abdul Basith · Basith MM · Basith</span>
                      </div>
                      <div>
                        <span className="text-[#8E8E88] block">Focus Areas</span>
                        <span className="font-semibold text-[#E6E6E2]">
                          Business · Creative Design · Technology · Digital Innovation
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8E8E88] block">Location</span>
                        <span className="font-semibold text-[#E6E6E2] inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#C6DF6F] shrink-0" />
                          <span>{personalBio.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Official Profile & Action Links */}
                    <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center gap-2.5 text-xs">
                      <a
                        href="https://www.linkedin.com/in/abdul-basith-mm/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href="https://www.instagram.com/baz_ith_m2/"
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                        <span>@baz_ith_m2</span>
                      </a>
                      <a
                        href="https://x.com/njanbasith"
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        <span>@njanbasith</span>
                      </a>
                      <a
                        href="tel:+919496660968"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call</span>
                      </a>
                      <a
                        href="https://basith-design-nu.vercel.app/"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Design Site</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleShareProfile}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#252623] hover:bg-[#F0DB73] text-[#F5F5F3] hover:text-[#141513] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedShare ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Row: Signature Gradient Pill + Learn More Arrow Link */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <button
              type="button"
              onClick={onGetStarted}
              className="btn-gradient-pill px-7 py-3 text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => smoothScrollTo('#work', { offset: -64 })}
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#F5F5F3] hover:text-[#F0DB73] transition-colors cursor-pointer group whitespace-nowrap shrink-0 py-2"
            >
              <span>Learn More</span>
              <ElongatedArrow />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Dramatic Portrait + Organic Gold-Lime Shapes + Rotating Stamp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[460px] h-[360px] sm:h-[420px] flex items-center justify-center">
            {/* Organic Morphing Lime-Gold Ambient Blob Backdrop */}
            <svg
              viewBox="0 0 420 420"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroBlobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F0DB73" />
                  <stop offset="55%" stopColor="#C6DF6F" />
                  <stop offset="100%" stopColor="#77C97E" />
                </linearGradient>
              </defs>
              <path
                d="M95,120 C125,55 215,40 275,78 C335,116 355,195 332,268 C308,342 225,375 152,350 C78,325 45,250 62,182 C70,152 80,145 95,120 Z"
                fill="url(#heroBlobGrad)"
                opacity="0.92"
              />
              <circle cx="88" cy="72" r="9" fill="#C6DF6F" opacity="0.85" />
              <ellipse cx="362" cy="312" rx="22" ry="26" fill="url(#heroBlobGrad)" opacity="0.85" />
              <circle cx="318" cy="366" r="10" fill="#87D67C" opacity="0.8" />
            </svg>

            {/* Portrait Container */}
            <div className="relative z-10 w-[260px] sm:w-[300px] h-[310px] sm:h-[360px] rounded-[36px] overflow-hidden border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.65)] bg-[#1C1D1B]">
              <img
                src={heroPortrait}
                alt="Abdul Basith MM — Entrepreneur, Businessman and Graphic Designer from Kerala, India"
                width={300}
                height={360}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151514]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F5F3]/95">
                <span className="font-extrabold tracking-tight">Abdul Basith MM</span>
                <span className="text-[#C6DF6F] font-semibold">Kerala, India</span>
              </div>
            </div>

            {/* Signature Circular Rotating Stamp Badge (top-right) */}
            <div className="absolute top-4 right-2 sm:right-0 z-20">
              <CircularStampBadge />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Elevated Stats & Works Strip Directly Below Hero Split */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 sm:mt-14 w-full rounded-[24px] bg-[#1D1E1C]/85 border border-white/[0.07] backdrop-blur-xl px-6 sm:px-10 py-6 sm:py-7 shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left 3 KPI Columns */}
          <div className="grid grid-cols-3 gap-6 sm:gap-12 w-full md:w-auto">
            <div>
              <div className="text-xs text-[#8E8E88] mb-1">Projects</div>
              <div className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F5F3] tabular-nums">
                50+
              </div>
            </div>
            <div>
              <div className="text-xs text-[#8E8E88] mb-1">Delivery</div>
              <div className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F5F3] tabular-nums">
                100%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#8E8E88] mb-1">Disciplines</div>
              <div className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F5F3] tabular-nums">
                5+
              </div>
            </div>
          </div>

          {/* Right Featured Showcase Stack */}
          <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-white/[0.06]">
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <span className="text-[#8E8E88]">Showcase</span>
              <span className="font-heading font-bold text-[#F5F5F3]">
                Basith Frames
              </span>
            </div>

            <button
              type="button"
              onClick={() => smoothScrollTo('#work', { offset: -64 })}
              className="flex items-center -space-x-2.5 group cursor-pointer"
              aria-label="Jump to featured works"
            >
              {collaboratorThumbs.map((thumb, idx) => (
                <div
                  key={idx}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#1D1E1C] bg-[#262724] transition-transform duration-200 group-hover:scale-105"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
