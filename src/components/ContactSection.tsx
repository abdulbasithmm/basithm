import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
  Globe,
} from 'lucide-react';
import { personalBio } from '../data';
import { smoothScrollTo } from '../utils/lenis';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    details: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const whatsappText = `Hi Basith! My name is ${formData.name} (${formData.email}${formData.phone ? `, Phone: ${formData.phone}` : ''}). Subject: ${formData.subject || 'Project Inquiry'}. Details: ${formData.details}`;
    window.open(`https://wa.me/919496660968?text=${encodeURIComponent(whatsappText)}`, '_blank');

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-snap-section snap-start scroll-mt-16 relative z-10 w-full pt-16 lg:pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto overflow-x-clip"
    >
      {/* Subtle Ambient Gold-Lime Glow */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-gradient-to-tr from-[#F0DB73]/10 via-[#87D67C]/8 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Reference-style Bold Display CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-14 space-y-6 max-w-3xl"
      >
        <h2
          className="font-heading font-bold text-3xl sm:text-5xl lg:text-[54px] text-[#F5F5F3] tracking-tight leading-[1.1]"
          style={{ textWrap: 'balance' }}
        >
          Let&apos;s Build Something <br className="hidden sm:inline" />
          Unforgettable Together.
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={personalBio.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient-pill px-7 py-3 text-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Start Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${personalBio.email}`}
            className="btn-outline-pill px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-[#C6DF6F]" />
            <span>{personalBio.email}</span>
          </a>
        </div>
      </motion.div>

      {/* Main Grid: Direct Channels + Interactive Project Brief Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-20">
        {/* Left Column: Direct Contact Info */}
        <div className="lg:col-span-5 space-y-4">
          <a
            href={personalBio.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover p-5 rounded-[22px] flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#87D67C]/15 text-[#87D67C] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#87D67C]">Fastest Response</div>
                <div className="text-[#F5F5F3] font-bold text-base">WhatsApp Chat</div>
                <div className="text-[#8E8E88] text-xs">{personalBio.phone}</div>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#87D67C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href={`mailto:${personalBio.email}`}
            className="glass-panel glass-panel-hover p-5 rounded-[22px] flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F0DB73]/15 text-[#F0DB73] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#8E8E88]">Direct Email</div>
                <div className="text-[#F5F5F3] font-bold text-base">{personalBio.email}</div>
                <div className="text-[#8E8E88] text-xs">Official Inquiries &amp; Assets</div>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#F0DB73] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <div className="glass-panel p-5 rounded-[22px] flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#252623] border border-white/[0.08] text-[#C6DF6F] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-medium text-[#8E8E88]">Base Location</div>
              <div className="text-[#F5F5F3] font-bold text-base">{personalBio.location}</div>
              <div className="text-[#8E8E88] text-xs">Serving Global Clients Remotely</div>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Project Brief Form */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-9 rounded-[24px]">
          <h3 className="font-heading font-bold text-[#F5F5F3] text-2xl mb-6">
            Quick Project Brief
          </h3>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#87D67C]/20 text-[#87D67C] border border-[#87D67C]/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-heading font-bold text-2xl text-[#F5F5F3]">
                Brief Redirected to WhatsApp!
              </h4>
              <p className="text-[#9C9C97] text-sm max-w-md mx-auto">
                Thank you! Your project brief details have been prepared for Basith&apos;s WhatsApp line. We will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-outline-pill mt-4 px-6 py-2.5 text-xs font-medium cursor-pointer"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Abdul Basith MM"
                    className="w-full px-4 py-3 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] text-sm focus:border-[#C6DF6F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. basithmm08@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] text-sm focus:border-[#C6DF6F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Motion Graphics & Video Editing"
                    className="w-full px-4 py-3 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] text-sm focus:border-[#C6DF6F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 94966 60968"
                    className="w-full px-4 py-3 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] text-sm focus:border-[#C6DF6F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                  Project Details / Overview
                </label>
                <textarea
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Tell us about your creative goals, timeline, key references or ideas..."
                  className="w-full px-4 py-3 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] text-sm focus:border-[#C6DF6F] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-gradient-pill w-full py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Submit Brief via WhatsApp</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Reference-Style Clean Multi-Column Footer */}
      <footer className="pt-12 border-t border-white/[0.07]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Summary + Social Icons */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(0, { duration: 1.1 });
              }}
              className="font-brand text-xl font-bold text-[#F5F5F3] inline-block"
            >
              Basith<span className="text-[#C6DF6F]">.</span>
            </a>
            <p className="text-xs text-[#8E8E88] leading-relaxed max-w-xs">
              Abdul Basith MM (Abdul Basith) — Entrepreneur, businessman, graphic designer, motion graphics artist, video editor, UI designer, and web developer from Kerala, India.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/baz_ith_m2/"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Instagram (@baz_ith_m2)"
                title="Instagram (@baz_ith_m2)"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-basith-mm/"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="LinkedIn (Abdul Basith MM)"
                title="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com/njanbasith"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="X (@njanbasith)"
                title="X (@njanbasith)"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://facebook.com/basithframes"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Facebook (@basithframes)"
                title="Facebook"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://in.pinterest.com/basithm2/"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Pinterest (@basithm2)"
                title="Pinterest"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={personalBio.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${personalBio.email}`}
                aria-label="Email"
                title="Email"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://basith-design-nu.vercel.app/"
                rel="me"
                aria-label="Graphic Design Portfolio"
                title="Graphic Design Portfolio"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <div className="font-heading font-bold text-[#F5F5F3] text-sm">Explore</div>
              <ul className="space-y-2.5 text-[#8E8E88]">
                <li>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('#about', { offset: -64 })}
                    className="hover:text-[#F0DB73] transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('#services', { offset: -64 })}
                    className="hover:text-[#F0DB73] transition-colors cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('#work', { offset: -64 })}
                    className="hover:text-[#F0DB73] transition-colors cursor-pointer"
                  >
                    Featured Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo('#testimonials', { offset: -64 })}
                    className="hover:text-[#F0DB73] transition-colors cursor-pointer"
                  >
                    Client Stories
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-heading font-bold text-[#F5F5F3] text-sm">Services</div>
              <ul className="space-y-2.5 text-[#8E8E88]">
                <li>Motion Graphics</li>
                <li>Video Editing</li>
                <li>
                  <a
                    href="https://basith-design-nu.vercel.app/"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    Graphic Design
                  </a>
                </li>
                <li>UI &amp; Web Design</li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-heading font-bold text-[#F5F5F3] text-sm">Profiles</div>
              <ul className="space-y-2.5 text-[#8E8E88]">
                <li>
                  <a
                    href="https://www.instagram.com/baz_ith_m2/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/abdul-basith-mm/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/njanbasith"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com/basithframes"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.pinterest.com/basithm2/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.reddit.com/user/basithmm/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-[#F0DB73] transition-colors"
                  >
                    Reddit
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-heading font-bold text-[#F5F5F3] text-sm">Studio</div>
              <ul className="space-y-2.5 text-[#8E8E88]">
                <li>{personalBio.brandName}</li>
                <li>Malappuram, Kerala</li>
                <li>{personalBio.phone}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6B66]">
          <span>Copyright &copy; {new Date().getFullYear()} {personalBio.brandName}. All rights reserved.</span>
          <span>Designed &amp; crafted by {personalBio.name}</span>
        </div>
      </footer>
    </section>
  );
};
