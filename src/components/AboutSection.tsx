import React, { useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  ArrowUpRight,
  Globe,
  Instagram,
  Linkedin,
  MessageCircle,
  Award,
} from 'lucide-react';
import { personalBio } from '../data';
import portraitImg from '../assets/images/hero_portrait_suit_1785661247796.jpg';

interface AboutSectionProps {
  onOpenContact: () => void;
  onOpenWork?: () => void;
}

const HangingStar = () => (
  <div className="flex flex-col items-center select-none pointer-events-none mb-4">
    <div className="w-[1px] h-6 bg-gradient-to-b from-transparent to-[#C6DF6F]/80" />
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#F0DB73]">
      <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
    </svg>
  </div>
);

const DesignerSignature = () => (
  <svg
    viewBox="0 0 220 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-40 sm:w-48 h-auto text-[#F5F5F3]/80 group-hover:text-[#F0DB73] transition-colors duration-300"
  >
    <path
      d="M20 58C32 25 48 18 54 40C58 55 42 72 35 66C28 60 40 32 65 35C82 37 70 60 88 56C102 53 110 40 122 45C136 50 132 62 148 53C162 45 178 30 195 38C205 42 210 50 215 44M45 50L185 45M105 68C125 72 160 70 188 64"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CircleArrow = () => (
  <div className="w-10 h-10 rounded-full bg-[#252623] border border-white/10 flex items-center justify-center text-[#9C9C97] group-hover:text-[#141513] group-hover:bg-gradient-to-r group-hover:from-[#F0DB73] group-hover:to-[#87D67C] group-hover:border-transparent group-hover:scale-105 transition-all duration-300 shadow-md shrink-0">
    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </div>
);

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenContact,
}) => {
  const [showCredentialsModal, setShowCredentialsModal] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  const listContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const listItemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.45,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  const experiences = [
    {
      period: '2024 – PRESENT',
      role: 'Founder & Creative Director',
      company: 'xyonify · Shopcart · Basith Frames',
    },
    {
      period: '2025 – 2026',
      role: 'Motion Graphics, Graphic Design & Web Design',
      company: 'Al Hidaya Islamic Academy, Kalamassery',
    },
    {
      period: '2021 – 2022',
      role: 'Graphic & Branding Designer',
      company: 'Freelance Projects',
    },
  ];

  const educations = [
    {
      period: '2019 - 2026',
      role: 'Bachelor’s Degree in Islamic Studies',
      institution: 'Darul Huda Islamic University',
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/abdul-basith-mm/',
      label: 'LinkedIn (Abdul Basith MM)',
      color: 'hover:text-[#C6DF6F] hover:border-[#C6DF6F]/40',
      isExternalProfile: true,
    },
    {
      icon: Instagram,
      href: 'https://www.instagram.com/baz_ith_m2/',
      label: 'Instagram (@baz_ith_m2)',
      color: 'hover:text-[#F0DB73] hover:border-[#F0DB73]/40',
      isExternalProfile: true,
    },
    {
      icon: Globe,
      href: 'https://x.com/njanbasith',
      label: 'X / Twitter (@njanbasith)',
      color: 'hover:text-[#F0DB73] hover:border-[#F0DB73]/40',
      isExternalProfile: true,
      isX: true,
    },
    {
      icon: MessageCircle,
      href: personalBio.whatsappUrl,
      label: 'WhatsApp',
      color: 'hover:text-[#87D67C] hover:border-[#87D67C]/40',
      isExternalProfile: false,
    },
  ];

  return (
    <section
      id="about"
      className="scroll-snap-section snap-start scroll-mt-16 relative z-10 w-full py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto overflow-x-clip"
    >
      {/* Section Header */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-10 sm:mb-12 space-y-2"
      >
        <motion.div
          variants={itemVariants}
          className="text-xs font-medium text-[#C6DF6F] tracking-wide"
        >
          Profile &amp; Background
        </motion.div>
        <motion.h2
          variants={itemVariants}
          className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F3] tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          Self-Summary.
        </motion.h2>
      </motion.div>

      {/* Bento Grid Container */}
      <div className="space-y-5">
        {/* ================= ROW 1: Avatar + Bio Summary ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Avatar Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col justify-center items-center relative overflow-hidden group hover:border-[#C6DF6F]/40 transition-colors duration-300"
          >
            <div className="w-full relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-[18px] overflow-hidden bg-gradient-to-tr from-[#262A22] via-[#3A3F2B] to-[#C6DF6F]/40 p-1 flex items-center justify-center">
              <img
                src={portraitImg}
                alt="Abdul Basith MM — Entrepreneur, Businessman and Graphic Designer"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[15px] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-[15px] bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Bio Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-6 sm:p-8 lg:p-9 shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col justify-between relative group hover:border-[#C6DF6F]/40 transition-colors duration-300"
          >
            <motion.div variants={listContainerVariants} className="space-y-3 sm:space-y-4">
              <motion.div variants={listItemVariants} className="flex items-start">
                <HangingStar />
              </motion.div>

              <motion.h3
                variants={listItemVariants}
                className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#F5F5F3] tracking-tight leading-none"
              >
                Abdul <span className="text-[#F0DB73]">Basith</span> MM
              </motion.h3>

              <motion.div
                variants={listItemVariants}
                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold text-[#C6DF6F] tracking-wide"
              >
                <span>Entrepreneur</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>Businessman</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>Graphic Designer</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-[#9C9C97] font-medium">{personalBio.location}</span>
              </motion.div>

              <motion.p
                variants={listItemVariants}
                className="text-[#9C9C97] text-xs sm:text-sm leading-relaxed pt-1"
              >
                <strong className="font-extrabold text-[#F5F5F3]">Abdul Basith MM</strong> is an{' '}
                <strong className="font-semibold text-[#E6E6E2]">
                  entrepreneur and graphic designer
                </strong>{' '}
                from <strong className="font-semibold text-[#F0DB73]">{personalBio.location}</strong>, founder of{' '}
                <strong className="font-semibold text-[#F5F5F3]">xyonify</strong> and{' '}
                <strong className="font-semibold text-[#F5F5F3]">Shopcart</strong>, focused on{' '}
                <strong className="font-semibold text-[#C6C6C1]">
                  entrepreneurship, AI &amp; digital innovation, graphic design, creative direction, motion &amp; video, and web development
                </strong>
                .
              </motion.p>
            </motion.div>

            <motion.div
              variants={listItemVariants}
              className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4 mt-5"
            >
              <div className="flex items-center gap-6 sm:gap-8 text-xs text-[#8E8E88]">
                <div className="tabular-nums">
                  <span className="font-heading font-bold text-[#F5F5F3] text-base mr-1">0.5+</span> Year Exp.
                </div>
                <div className="tabular-nums">
                  <span className="font-heading font-bold text-[#F5F5F3] text-base mr-1">50+</span> Projects
                </div>
                <div className="tabular-nums">
                  <span className="font-heading font-bold text-[#F5F5F3] text-base mr-1">100%</span> Delivery
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ================= ROW 2: Experience + Education ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
        >
          {/* Experience Card */}
          <motion.div
            variants={itemVariants}
            className="rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-6 sm:p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col justify-between space-y-5 hover:border-[#C6DF6F]/40 transition-colors duration-300"
          >
            <div>
              <h4 className="text-xs font-semibold text-[#C6DF6F] tracking-wide mb-4">
                Experience
              </h4>

              <motion.div variants={listContainerVariants} className="space-y-4">
                {experiences.map((exp, idx) => (
                  <motion.div key={idx} variants={listItemVariants} className="group/item">
                    <div className="text-[11px] text-[#8E8E88] font-medium tabular-nums">
                      {exp.period}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#F5F5F3] group-hover/item:text-[#F0DB73] transition-colors mt-0.5">
                      {exp.role}
                    </div>
                    <div className="text-xs text-[#9C9C97] mt-0.5">
                      {exp.company}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            variants={itemVariants}
            className="rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-6 sm:p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col justify-between space-y-5 hover:border-[#C6DF6F]/40 transition-colors duration-300"
          >
            <div>
              <h4 className="text-xs font-semibold text-[#C6DF6F] tracking-wide mb-4">
                Education
              </h4>

              <motion.div variants={listContainerVariants} className="space-y-4">
                {educations.map((edu, idx) => (
                  <motion.div key={idx} variants={listItemVariants} className="group/item">
                    <div className="text-[11px] text-[#8E8E88] font-medium tabular-nums">
                      {edu.period}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#F5F5F3] group-hover/item:text-[#F0DB73] transition-colors mt-0.5">
                      {edu.role}
                    </div>
                    <div className="text-xs text-[#9C9C97] mt-0.5">
                      {edu.institution}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= ROW 3: Profiles + Work Together + Credentials ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left: Profiles */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-12 lg:col-span-3 rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-5 sm:p-6 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:border-[#C6DF6F]/40 transition-colors duration-300 group"
          >
            <div className="p-3 rounded-2xl bg-[#151514] border border-white/[0.06] grid grid-cols-4 gap-2 place-items-center mb-6">
              {socialLinks.map((soc, sIdx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={sIdx}
                    href={soc.href}
                    target="_blank"
                    rel={soc.isExternalProfile ? 'me noopener noreferrer' : 'noopener noreferrer'}
                    aria-label={soc.label}
                    className={`w-10 h-10 rounded-xl bg-[#252623] border border-white/[0.07] flex items-center justify-center text-[#C6C6C1] transition-all duration-200 hover:scale-105 ${soc.color}`}
                    title={soc.label}
                  >
                    {'isX' in soc && soc.isX ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="flex items-end justify-between">
              <div>
                <span className="text-xs font-medium text-[#8E8E88]">
                  Stay With Me
                </span>
                <h4 className="text-lg font-bold text-[#F5F5F3] mt-0.5 group-hover:text-[#F0DB73] transition-colors">
                  Profiles
                </h4>
              </div>

              <CircleArrow />
            </div>
          </motion.div>

          {/* Center: Let's work together */}
          <motion.div
            variants={itemVariants}
            onClick={onOpenContact}
            className="md:col-span-12 lg:col-span-6 rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-6 sm:p-8 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:border-[#C6DF6F]/45 transition-colors duration-300 group cursor-pointer relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <HangingStar />
            </div>

            <div className="my-4">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F5F3] leading-tight tracking-tight">
                Let&apos;s <br />
                <span className="font-bold text-[#F5F5F3] group-hover:text-[#C6DF6F] transition-colors">
                  work together.
                </span>
              </h3>
            </div>

            <div className="flex items-center justify-end">
              <CircleArrow />
            </div>
          </motion.div>

          {/* Right: Credentials */}
          <motion.div
            variants={itemVariants}
            onClick={() => setShowCredentialsModal(true)}
            className="md:col-span-12 lg:col-span-3 rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] p-5 sm:p-6 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.45)] hover:border-[#C6DF6F]/40 transition-colors duration-300 group cursor-pointer"
          >
            <div className="p-3 rounded-2xl bg-[#151514] border border-white/[0.06] flex items-center justify-center min-h-[75px] mb-6">
              <DesignerSignature />
            </div>

            <div className="flex items-end justify-between">
              <div>
                <span className="text-xs font-medium text-[#8E8E88]">
                  More About Me
                </span>
                <h4 className="text-lg font-bold text-[#F5F5F3] mt-0.5 group-hover:text-[#F0DB73] transition-colors">
                  Credentials
                </h4>
              </div>

              <CircleArrow />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Credentials Modal */}
      {showCredentialsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" data-lenis-prevent>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            data-lenis-prevent
            className="relative w-full max-w-xl rounded-[24px] bg-[#1C1D1B] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#F0DB73]" />
                <h3 className="font-heading font-bold text-xl text-[#F5F5F3]">
                  Designer Credentials &amp; Bio
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCredentialsModal(false)}
                className="w-8 h-8 rounded-full bg-[#252623] border border-white/10 text-[#9C9C97] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#C6C6C1]">
              <div>
                <h4 className="text-xs font-semibold text-[#C6DF6F] mb-1">
                  Full Name
                </h4>
                <p className="text-[#F5F5F3] font-semibold">
                  {personalBio.name}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#C6DF6F] mb-1">
                  Venture
                </h4>
                <p className="text-[#F0DB73] font-semibold">
                  Founder: xyonify | Shopcart
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#C6DF6F] mb-1">
                  Disciplines
                </h4>
                <p className="text-xs leading-relaxed text-[#9C9C97]">
                  Entrepreneurship · AI &amp; Digital Innovation · Graphic Design · Creative Direction · Motion &amp; Video · Web Development
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#C6DF6F] mb-1">
                  Location &amp; Verified Contact
                </h4>
                <p className="text-xs text-[#9C9C97]">
                  Location: <span className="text-[#F5F5F3]">{personalBio.location}</span>
                  <br />
                  Email: <span className="text-[#F5F5F3]">{personalBio.email}</span>
                  <br />
                  Phone / WhatsApp: <span className="text-[#F5F5F3]">{personalBio.phone}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setShowCredentialsModal(false);
                  onOpenContact();
                }}
                className="btn-gradient-pill px-6 py-2.5 text-xs cursor-pointer"
              >
                Contact Basith
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
