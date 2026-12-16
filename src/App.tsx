import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { CustomCursor } from './components/CustomCursor';
import { InteractiveModal } from './components/InteractiveModal';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { ChatAiPage } from './components/chat/ChatAiPage';
import { ModalState, StoreItem } from './types';
import { MessageCircle } from 'lucide-react';
import { personalBio } from './data';
import { initLenis, destroyLenis, getLenis } from './utils/lenis';
import { ScrollProgressBar } from './components/ScrollProgressBar';

type AppRoute = 'portfolio' | 'chat';

function getRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'portfolio';
  return window.location.pathname === '/chat' ? 'chat' : 'portfolio';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromLocation());
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    type: null,
  });

  const [cart, setCart] = useState<StoreItem[]>([]);

  // Sync browser back/forward navigation between / and /chat
  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (nextRoute: AppRoute) => {
    if (typeof window !== 'undefined') {
      const targetPath = nextRoute === 'chat' ? '/chat' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo(0, 0);
    }
    setModalState({ isOpen: false, type: null });
    setRoute(nextRoute);
  };

  // Initialize Lenis smooth scrolling only on the main portfolio page
  useEffect(() => {
    if (route === 'portfolio') {
      initLenis();
      return () => {
        destroyLenis();
      };
    }
    destroyLenis();
    return undefined;
  }, [route]);

  // Pause Lenis scrolling when modal is open to avoid background jitter
  useEffect(() => {
    if (route !== 'portfolio') return;
    const lenis = getLenis();
    if (lenis) {
      if (modalState.isOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
  }, [modalState.isOpen, route]);

  if (route === 'chat') {
    return <ChatAiPage onBackToPortfolio={() => navigateTo('portfolio')} />;
  }

  const handleOpenStartProject = () => {
    setModalState({ isOpen: true, type: 'project' });
  };

  const handleOpenWork = () => {
    setModalState({ isOpen: true, type: 'work' });
  };

  const handleOpenAbout = () => {
    setModalState({ isOpen: true, type: 'about' });
  };

  const handleOpenServices = () => {
    setModalState({ isOpen: true, type: 'services' });
  };

  const handleOpenStore = () => {
    setModalState({ isOpen: true, type: 'store' });
  };

  const handleOpenTestimonials = () => {
    setModalState({ isOpen: true, type: 'testimonials' });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, type: null });
  };

  const handleAddToCart = (item: StoreItem) => {
    if (!cart.some((c) => c.id === item.id)) {
      setCart((prev) => [...prev, item]);
    }
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== itemId));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#151514] text-[#F5F5F3] flex flex-col justify-between overflow-x-clip selection:bg-[#C6DF6F] selection:text-[#141513] scroll-smooth">
      {/* Top Animated Scroll Progress Bar (Lenis-tracked) */}
      <ScrollProgressBar />

      {/* Background Cinematic Gradients & Effects */}
      <div className="noise-overlay" />
      <div className="vignette-overlay" />

      {/* Interactive Cursor Spotlight (Suppressed over Work Section) */}
      <CustomCursor />

      {/* Header Navigation */}
      <HeaderNav
        onOpenStartProject={handleOpenStartProject}
        onOpenWork={handleOpenWork}
        onOpenServices={handleOpenServices}
        onOpenStore={handleOpenStore}
        onOpenTestimonials={handleOpenTestimonials}
        onOpenAbout={handleOpenAbout}
        onOpenChatAi={() => navigateTo('chat')}
      />

      {/* Main Scroll-Snap Container */}
      <main className="scroll-snap-main snap-y snap-proximity scroll-pt-16 w-full flex flex-col">
        {/* Hero Section */}
        <HeroSection onGetStarted={handleOpenStartProject} />

        {/* Additional Detailed Sections Matching Hero Aesthetic */}
        <AboutSection
          onOpenContact={handleOpenStartProject}
          onOpenWork={handleOpenWork}
        />

        <ServicesSection onOpenContact={handleOpenStartProject} />

        <WorkSection />

        <TestimonialsSection />

        <InstagramSection />

        <ContactSection />
      </main>

      {/* Floating Quick Action Widget for WhatsApp */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center space-x-3">
        {/* WhatsApp direct chat bubble */}
        <a
          href={personalBio.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb956] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all hover:scale-110 flex items-center justify-center group cursor-pointer"
          title="Direct Chat on WhatsApp (+91 94966 60968)"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-bold whitespace-nowrap transition-all duration-300">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Interactive Modal / Drawer */}
      <InteractiveModal
        modalState={modalState}
        onClose={handleCloseModal}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
      />
    </div>
  );
}
