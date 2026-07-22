import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const ServiceModal = ({ isOpen, onClose, service }) => {
  // We can't return null early anymore, otherwise AnimatePresence can't run the exit animation!
  const Icon = service ? LucideIcons[service.icon] : null;

  React.useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = `${scrollbarWidth}px`;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.paddingRight = '0px';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.paddingRight = '0px';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // FIX: We wrap EVERYTHING in createPortal so the AnimatePresence lives in the body
  return createPortal(
    <AnimatePresence>
      {/* We check for BOTH isOpen and service here */}
      {isOpen && service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8 overflow-hidden"
        >
          {/* Backdrop Blur - clicking this closes the modal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-[#050505]/80 border border-white/10 rounded-[32px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col md:flex-row glass-gradient"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:rotate-90 group"
            >
              <X className="w-6 h-6 text-white group-hover:text-neon-blue" />
            </button>

            {/* Left: Content Area */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-blue">
                  {Icon && <Icon className="w-6 h-6" />}
                </div>
                <h3 className="text-neon-blue font-semibold tracking-wider text-sm uppercase">Our Expertise</h3>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                {service.title}
              </h2>
              <p className="text-xl text-white/70 font-medium mb-8 leading-relaxed max-w-2xl">
                {service.tagline}
              </p>

              <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent mb-10" />

              {/* Description */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                <div>
                  <h4 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                    Overview
                  </h4>
                  <p className="text-white/60 leading-relaxed text-lg">
                    {service.detailContent || service.desc}
                  </p>
                </div>

                <div>
                  <h4 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                    Key Features
                  </h4>
                  <ul className="space-y-3">
                    {service.features?.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/70">
                        <CheckCircle2 className="w-5 h-5 text-neon-blue mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ROI & Use Cases */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 bg-white/5 border border-white/5 p-8 rounded-2xl">
                <div>
                  <h4 className="text-white text-lg font-bold mb-3">ROI Benefits</h4>
                  <p className="text-white/60 leading-relaxed font-light">
                    {service.benefits}
                  </p>
                </div>
                <div>
                  <h4 className="text-white text-lg font-bold mb-3">Who it's for</h4>
                  <p className="text-white/60 leading-relaxed font-light">
                    {service.useCases}
                  </p>
                </div>
              </div>

              {/* Popup CTAs */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://wa.me/message/GUX5ZJBUSJO4N1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-neon-blue text-black font-bold rounded-xl hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                >
                  <Calendar className="w-5 h-5" />
                  Book a Call
                </a>
              </div>
            </div>

            {/* Right: Visual Area */}
            <div className="hidden lg:flex w-[40%] bg-gradient-to-br from-neon-blue/10 to-transparent relative items-center justify-center p-12 overflow-hidden border-l border-white/10">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-purple rounded-full blur-[120px]" />
              </div>

              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center">
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-48 h-48 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center mb-8 relative group"
                >
                  {/* Decorative Rings */}
                  <div className="absolute inset-0 border border-neon-blue/20 rounded-[40px] scale-125 animate-[ping_3s_ease-in-out_infinite]" />
                  <div className="absolute inset-0 border border-neon-purple/20 rounded-[40px] scale-150 animate-[ping_4s_ease-in-out_infinite]" />

                  {Icon && <Icon className="w-24 h-24 text-white group-hover:text-neon-blue transition-colors duration-500" strokeWidth={1} />}
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/40 text-sm italic">Engineered for Excellence</p>

                <div className="mt-auto pt-10">
                  <div className="flex gap-2 justify-center mb-4">
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-neon-blue/40" />)}
                  </div>
                  <p className="text-neon-blue/60 text-[10px] tracking-[0.2em] uppercase font-bold">Innovative Systems 2026</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body // createPortal attaches all of the above to the body tag
  );
};

export default ServiceModal;