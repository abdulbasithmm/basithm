import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowUpRight,
  Layout,
  Code2,
  Video,
  Film,
  Palette,
  Check,
} from 'lucide-react';
import { basithServices } from '../data';

interface ServicesSectionProps {
  onOpenContact: () => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'layout':
      return <Layout className="w-5 h-5 text-[#F0DB73]" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-[#C6DF6F]" />;
    case 'videocam':
      return <Video className="w-5 h-5 text-[#87D67C]" />;
    case 'movie_edit':
      return <Film className="w-5 h-5 text-[#F0DB73]" />;
    case 'palette':
      return <Palette className="w-5 h-5 text-[#C6DF6F]" />;
    default:
      return <Sparkles className="w-5 h-5 text-[#C6DF6F]" />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="services"
      className="relative z-10 w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto select-none overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[320px] bg-[#C6DF6F]/8 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-xl">
          <div className="text-xs font-medium text-[#C6DF6F] tracking-wide">
            Capabilities
          </div>
          <h2
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F3] tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Services &amp; Expertise.
          </h2>
        </div>

        <p className="text-[#9C9C97] text-sm leading-relaxed max-w-md">
          High-impact visual solutions crafted to elevate your brand story through UI design, web development, motion graphics, and video production.
        </p>
      </div>

      {/* Services Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {basithServices.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            onClick={() => {
              if (service.link) {
                window.location.href = service.link;
              } else {
                onOpenContact();
              }
            }}
            className="rounded-[24px] bg-[#1C1D1B] border border-white/[0.07] hover:border-[#C6DF6F]/50 p-6 sm:p-8 flex flex-col justify-between relative group overflow-hidden transition-all duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1 cursor-pointer min-h-[300px]"
          >
            {/* Subtle top-right hover warm glow */}
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#C6DF6F]/0 group-hover:bg-[#C6DF6F]/12 blur-[45px] rounded-full pointer-events-none transition-all duration-500" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#252623] border border-white/[0.08] flex items-center justify-center group-hover:border-[#C6DF6F]/40 transition-colors">
                  {getServiceIcon(service.icon)}
                </div>
                <div className="w-9 h-9 rounded-full bg-[#252623] border border-white/[0.08] flex items-center justify-center text-[#9C9C97] group-hover:bg-gradient-to-r group-hover:from-[#F0DB73] group-hover:to-[#87D67C] group-hover:text-[#141513] group-hover:border-transparent transition-all">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F5F3] tracking-tight mb-2.5 group-hover:text-[#F0DB73] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#9C9C97] text-xs sm:text-sm leading-relaxed mb-6">
                {service.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.07] space-y-2">
              {service.features.map((feature, fIdx) => (
                <div
                  key={fIdx}
                  className="flex items-center gap-2.5 text-xs text-[#C6C6C1]"
                >
                  <Check className="w-3.5 h-3.5 text-[#87D67C] shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
