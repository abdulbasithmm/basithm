import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  User,
  Layers,
  Briefcase,
  Users,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { smoothScrollTo } from '../utils/lenis';

interface HeaderNavProps {
  onOpenStartProject: () => void;
  onOpenWork: () => void;
  onOpenServices: () => void;
  onOpenStore?: () => void;
  onOpenTestimonials: () => void;
  onOpenAbout: () => void;
  onOpenChatAi: () => void;
  cartCount?: number;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onOpenStartProject,
  onOpenWork,
  onOpenServices,
  onOpenTestimonials,
  onOpenAbout,
  onOpenChatAi,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['about', 'services', 'work', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (id: string, fallbackModal: () => void) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      smoothScrollTo(`#${id}`, { offset: -64, duration: 1.1 });
    } else {
      fallbackModal();
    }
  };

  const navItems = [
    { id: 'about', label: 'About', icon: User, action: onOpenAbout },
    { id: 'services', label: 'Services', icon: Layers, action: onOpenServices },
    { id: 'work', label: 'Works', icon: Briefcase, action: onOpenWork },
    { id: 'testimonials', label: 'Clients', icon: Users, action: onOpenTestimonials },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#151514]/85 backdrop-blur-xl border-b border-white/[0.06] py-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.45)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              smoothScrollTo(0, { duration: 1.1 });
            }}
            className="font-brand text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F3] hover:text-[#F0DB73] transition-colors whitespace-nowrap shrink-0"
          >
            Basith<span className="text-[#C6DF6F]">.</span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#C6C6C1]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id, item.action)}
                  className={`relative py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#F5F5F3]' : 'text-[#A0A09B] hover:text-[#F5F5F3]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#F0DB73] to-[#87D67C] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}

            <a
              href="/chat"
              onClick={(e) => {
                e.preventDefault();
                onOpenChatAi();
              }}
              className="relative py-1 inline-flex items-center gap-1.5 text-[#F0DB73] hover:text-[#C6DF6F] transition-colors cursor-pointer whitespace-nowrap shrink-0 font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chat AI</span>
            </a>
          </nav>

          {/* Zone 3: Single Outlined Pill Action matching reference */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenStartProject}
              className="btn-outline-pill px-5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Project
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#1C1D1B] text-[#F5F5F3] hover:border-[#C6DF6F] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-[#F0DB73]" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[400px] rounded-[24px] bg-[#1C1D1B]/98 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.85)] lg:hidden"
            >
              <div className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id, item.action)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/[0.08] text-[#F0DB73]'
                          : 'text-[#C6C6C1] hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-[#C6DF6F]' : 'text-[#8E8E88]'}`} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#8E8E88]" />
                    </button>
                  );
                })}

                <a
                  href="/chat"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onOpenChatAi();
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-[#F0DB73] hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-[#C6DF6F]" aria-hidden="true" />
                    <span>Chat AI</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#F0DB73]" />
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStartProject();
                  }}
                  className="btn-gradient-pill w-full py-3 px-5 text-sm cursor-pointer"
                >
                  Start Project
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
