import React, { useState } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Trophy,
  ShoppingBag,
  MessageCircle,
  Video,
  Film,
  Palette,
  Download,
  Mail,
  MapPin,
  ExternalLink,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ModalState, StoreItem } from '../types';
import {
  personalBio,
  basithServices,
  clientStories,
  storeProducts,
  recognitionData
} from '../data';
import aboutPortrait from '../assets/images/hero_portrait_suit_1785661247796.jpg';

interface InteractiveModalProps {
  modalState: ModalState;
  onClose: () => void;
  cart: StoreItem[];
  onAddToCart: (item: StoreItem) => void;
  onRemoveFromCart: (itemId: string) => void;
}

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  modalState,
  onClose,
  cart,
  onAddToCart,
  onRemoveFromCart,
}) => {
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '$25k - $50k',
    scope: 'Motion Graphics & Video Editing',
    message: '',
  });

  if (!modalState.isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hi Basith! My name is ${formData.name} (${formData.email}${formData.phone ? `, Phone: ${formData.phone}` : ''}). Subject: ${formData.scope}. Details: ${formData.message}`;
    window.open(`https://wa.me/919496660968?text=${encodeURIComponent(whatsappText)}`, '_blank');
    setProjectSubmitted(true);
  };

  const handleAddToCartClick = (item: StoreItem) => {
    onAddToCart(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 2000);
  };

  const cartTotal = cart.reduce((acc, curr) => acc + curr.priceNum, 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto" data-lenis-prevent>
        {/* Dark backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-2xl"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent
          className="relative z-10 w-full max-w-4xl bg-[#1C1D1B] rounded-[28px] p-6 sm:p-8 lg:p-10 border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.85)] my-auto max-h-[88vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-[#262724] hover:bg-[#C6DF6F] text-[#F5F5F3] hover:text-[#141513] flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* ================= PROJECT BRIEF / CONTACT FORM ================= */}
          {modalState.type === 'project' && (
            <div>
              {!projectSubmitted ? (
                <div>
                  <div className="text-[#C6DF6F] text-xs font-medium tracking-wide mb-2">
                    Initiate Project Brief
                  </div>
                  <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-2">
                    Start a Project
                  </h2>
                  <p className="text-[#9C9C97] text-sm mb-6">
                    Define your project scope with <span className="text-[#F5F5F3] font-medium">{personalBio.name}</span> ({personalBio.brandName}). You can also reach out directly via WhatsApp for instant response.
                  </p>

                  {/* Direct WhatsApp Quick Bar */}
                  <div className="p-4 rounded-2xl mb-6 border border-[#87D67C]/25 bg-[#87D67C]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#87D67C] text-[#141513] flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[#F5F5F3] font-bold text-sm">Need a faster response?</div>
                        <div className="text-[#9C9C97] text-xs">Direct chat with Abdul Basith MM on WhatsApp</div>
                      </div>
                    </div>
                    <a
                      href={personalBio.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient-pill w-full sm:w-auto px-5 py-2.5 text-xs flex items-center justify-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          className="w-full h-12 px-4 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] focus:outline-none focus:border-[#C6DF6F] transition-colors text-sm"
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
                          className="w-full h-12 px-4 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] focus:outline-none focus:border-[#C6DF6F] transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                          Subject *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.scope}
                          onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                          placeholder="e.g. Motion Graphics & Video Editing"
                          className="w-full h-12 px-4 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] focus:outline-none focus:border-[#C6DF6F] transition-colors text-sm"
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
                          className="w-full h-12 px-4 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] focus:outline-none focus:border-[#C6DF6F] transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#9C9C97] mb-2">
                        Project Brief / Message
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your video or brand design concept..."
                        className="w-full p-4 rounded-xl bg-[#151514] border border-white/10 text-[#F5F5F3] placeholder-[#6B6B66] focus:outline-none focus:border-[#C6DF6F] transition-colors text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gradient-pill w-full h-13 text-sm flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Submit Project Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#87D67C]/20 text-[#87D67C] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#F5F5F3]">
                    Inquiry Transmitted
                  </h3>
                  <p className="text-[#9C9C97] text-sm max-w-md mx-auto">
                    Thank you, <span className="text-white font-medium">{formData.name || 'Partner'}</span>. <span className="text-white font-medium">{personalBio.name}</span> will review your brief for <span className="text-white font-medium">{formData.scope}</span> and reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setProjectSubmitted(false)}
                    className="btn-outline-pill mt-6 px-6 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= ABOUT ABDUL BASITH MM ================= */}
          {modalState.type === 'about' && (
            <div>
              <div className="text-[#C6DF6F] text-xs font-medium tracking-wide mb-2">
                The Visual Artist
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-6">
                About {personalBio.name}
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#151514] p-2 border border-white/10">
                  <img
                    src={aboutPortrait}
                    alt="Abdul Basith MM"
                    referrerPolicy="no-referrer"
                    className="w-full h-80 object-cover rounded-xl transition-all duration-700"
                  />
                  <div className="p-4 flex items-center justify-between text-xs">
                    <span className="text-[#C6C6C1] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F0DB73]" />
                      {personalBio.location}
                    </span>
                    <span className="text-[#87D67C] font-medium">
                      Freelance Open
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 text-[#C6C6C1] text-sm leading-relaxed">
                  <p className="text-[#F5F5F3] font-medium text-base leading-snug">
                    {personalBio.bio1}
                  </p>
                  <p className="text-[#9C9C97]">{personalBio.bio2}</p>

                  <div className="pt-4 grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#151514] border border-white/[0.08]">
                      <div className="text-xs text-[#F0DB73] font-semibold mb-1">
                        Core Software
                      </div>
                      <div className="text-[#F5F5F3] font-medium text-xs">
                        After Effects · Premiere Pro · Photoshop
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#151514] border border-white/[0.08]">
                      <div className="text-xs text-[#C6DF6F] font-semibold mb-1">
                        Specializations
                      </div>
                      <div className="text-[#F5F5F3] font-medium text-xs">
                        Lyric Videos · Motion Graphics · Event Branding
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={personalBio.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient-pill px-6 py-3 text-xs flex items-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat (+91 94966 60968)</span>
                </a>
                <a
                  href={`mailto:${personalBio.email}`}
                  className="btn-outline-pill px-6 py-3 text-xs font-medium flex items-center space-x-2"
                >
                  <Mail className="w-4 h-4 text-[#F0DB73]" />
                  <span>{personalBio.email}</span>
                </a>
              </div>
            </div>
          )}

          {/* ================= SERVICES ================= */}
          {modalState.type === 'services' && (
            <div>
              <div className="text-[#C6DF6F] text-xs font-medium tracking-wide mb-2">
                Capabilities &amp; Solutions
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-2">
                Creative Services
              </h2>
              <p className="text-[#9C9C97] text-sm mb-6">
                Delivering high-quality visual content that elevates your brand. From motion to still graphics, I provide professional services tailored to your needs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {basithServices.map((service) => (
                  <div
                    key={service.id}
                    className="p-6 rounded-2xl bg-[#151514] flex flex-col justify-between hover:border-[#C6DF6F]/50 transition-all group border border-white/[0.08]"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#252623] text-[#F0DB73] flex items-center justify-center mb-4">
                        {service.id === 'motion-graphics' && <Video className="w-6 h-6" />}
                        {service.id === 'video-editing' && <Film className="w-6 h-6" />}
                        {service.id === 'graphic-design' && <Palette className="w-6 h-6" />}
                        {service.id !== 'motion-graphics' &&
                          service.id !== 'video-editing' &&
                          service.id !== 'graphic-design' && <Sparkles className="w-6 h-6" />}
                      </div>
                      <h3 className="font-heading font-bold text-[#F5F5F3] text-xl mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[#9C9C97] text-xs leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <ul className="space-y-2 mb-6 text-xs text-[#C6C6C1]">
                        {service.features.map((f, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <Check className="w-3.5 h-3.5 text-[#87D67C] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => {
                          if (service.link) {
                            window.location.href = service.link;
                          } else {
                            onClose();
                          }
                        }}
                        className="btn-outline-pill w-full py-2.5 text-xs font-medium flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <span>Book Service</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= DIGITAL STORE ================= */}
          {modalState.type === 'store' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[#C6DF6F] text-xs font-medium tracking-wide">
                  Pro Assets &amp; Templates
                </div>
                {cart.length > 0 && (
                  <span className="text-xs text-[#F0DB73] font-bold tabular-nums">
                    {cart.length} item(s) in cart — Total: ₹{cartTotal}
                  </span>
                )}
              </div>

              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-2">
                Basith Digital Store
              </h2>
              <p className="text-[#9C9C97] text-sm mb-6">
                High-quality project files, motion graphics presets, and templates to speed up your production workflow.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                {storeProducts.map((prod) => {
                  const isAdded = addedItemIds[prod.id];
                  const isInCart = cart.some((c) => c.id === prod.id);

                  return (
                    <div
                      key={prod.id}
                      className="rounded-2xl bg-[#151514] overflow-hidden flex flex-col justify-between hover:border-[#C6DF6F]/50 transition-all group border border-white/[0.08]"
                    >
                      <div>
                        <div className="relative h-44 overflow-hidden bg-[#151514]">
                          <img
                            src={prod.image}
                            alt={prod.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] text-[#F5F5F3] flex items-center space-x-1 border border-white/10">
                            <Download className="w-3 h-3 text-[#C6DF6F]" />
                            <span>{prod.downloads}</span>
                          </div>
                        </div>

                        <div className="p-4">
                          <span className="text-[11px] text-[#C6DF6F]">
                            {prod.category}
                          </span>
                          <h4 className="font-heading font-bold text-[#F5F5F3] text-base mt-1 mb-1">
                            {prod.title}
                          </h4>
                          <p className="text-[#9C9C97] text-xs leading-relaxed mb-4">
                            {prod.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 pt-3 flex items-center justify-between border-t border-white/[0.08] mt-auto">
                        <span className="font-heading font-bold text-[#F5F5F3] text-lg tabular-nums">
                          {prod.price}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleAddToCartClick(prod)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                            isAdded || isInCart
                              ? 'bg-[#87D67C] text-[#141513]'
                              : 'btn-gradient-pill'
                          }`}
                        >
                          {isAdded || isInCart ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>In Cart</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {cart.length > 0 && (
                <div className="p-5 rounded-2xl bg-[#151514] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#F5F5F3] tracking-wide">
                      Selected Items ({cart.length})
                    </span>
                    <span className="text-sm font-bold text-[#F0DB73] tabular-nums">
                      Total: ₹{cartTotal}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-[#1C1D1B] text-[#F5F5F3] border border-white/[0.08]"
                      >
                        <span className="font-medium">{item.title}</span>
                        <div className="flex items-center space-x-3">
                          <span className="font-bold text-[#C6DF6F] tabular-nums">{item.price}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveFromCart(item.id)}
                            className="text-[#8E8E88] hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/919496660968?text=Hi%20Basith!%20I%20would%20like%20to%20purchase%20these%20store%20templates:%20${encodeURIComponent(
                      cart.map((c) => c.title).join(', ')
                    )}%20(Total:%20₹${cartTotal})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient-pill w-full py-3 text-xs flex items-center justify-center space-x-2"
                  >
                    <span>Checkout via WhatsApp (₹{cartTotal})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ================= CLIENT TESTIMONIALS ================= */}
          {modalState.type === 'testimonials' && (
            <div>
              <div className="text-[#C6DF6F] text-xs font-medium tracking-wide mb-2">
                Endorsements
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-2">
                Client Stories
              </h2>
              <p className="text-[#9C9C97] text-sm mb-6">
                Hear from creative founders, record labels, and producers who have collaborated with <span className="text-[#F5F5F3] font-medium">{personalBio.name}</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                {clientStories.map((story) => (
                  <div
                    key={story.id}
                    className="p-6 rounded-2xl bg-[#151514] flex flex-col justify-between border border-white/[0.08]"
                  >
                    <p className="text-[#C6C6C1] text-xs sm:text-sm leading-relaxed mb-6 italic">
                      &ldquo;{story.quote}&rdquo;
                    </p>

                    <div className="pt-4 border-t border-white/[0.08]">
                      <div className="text-[#F5F5F3] font-bold text-sm">{story.author}</div>
                      <div className="text-[#8E8E88] text-xs mt-0.5">
                        {story.role} · <span className="text-[#C6DF6F] font-medium">{story.company}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= RECOGNITION ================= */}
          {modalState.type === 'recognition' && (
            <div>
              <div className="flex items-center space-x-2 text-[#F0DB73] text-xs font-medium mb-2">
                <Trophy className="w-4 h-4" />
                <span>Global Accolades</span>
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F5F5F3] mb-3">
                {recognitionData.title}
              </h2>
              <p className="text-[#9C9C97] text-sm mb-8">
                {recognitionData.tagline}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {recognitionData.stats.map((s, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#151514] border border-white/[0.08]">
                    <div className="font-heading font-bold text-4xl text-[#C6DF6F] mb-2 tabular-nums">
                      {s.number}
                    </div>
                    <p className="text-[#F5F5F3] text-xs leading-relaxed">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <h4 className="font-heading font-bold text-[#F5F5F3] text-sm mb-4">
                Industry Recognition &amp; Awards
              </h4>
              <ul className="space-y-3">
                {recognitionData.awards.map((award, i) => (
                  <li
                    key={i}
                    className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#151514] border border-white/[0.08] text-xs text-[#F5F5F3]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#87D67C] shrink-0" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
