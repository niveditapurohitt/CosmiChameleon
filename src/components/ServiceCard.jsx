import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

const ServiceCard = ({ service, onClick }) => {
  const Icon = LucideIcons[service.icon];

  return (
    <motion.div
      onClick={() => onClick(service)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1]
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
        boxShadow: "0 0 30px rgba(0, 212, 255, 0.3)",
        borderColor: "rgba(0, 212, 255, 0.5)"
      }}
      className="group relative flex min-h-[220px] flex-col items-center text-center p-4 rounded-[18px] bg-[rgba(5,10,15,0.82)] backdrop-blur-[18px] border-[1px] border-[rgba(0,212,255,0.2)] overflow-hidden transition-all duration-500 h-full shadow-[0_0_15px_rgba(0,212,255,0.05)] cursor-pointer"
    >
      {/* Dynamic Glow Effect - Matching Why Choose */}
      <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(0,212,255,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex justify-center w-full mb-4 relative z-10">
        <div className="w-[52px] h-[52px] rounded-[16px] bg-[linear-gradient(135deg,rgba(0,212,255,0.1),rgba(0,255,136,0.05))] flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-[#050505] transition-all duration-500 shadow-[0_0_20px_rgba(0,212,255,0.1)] group-hover:shadow-[0_0_30px_var(--neon-blue)] border border-[rgba(0,212,255,0.2)] relative">
          {Icon && <Icon size={22} className="relative z-10 transition-transform group-hover:scale-110 group-hover:rotate-y-180" />}
        </div>
      </div>

      <div className="flex-1 relative z-10 w-full text-center">
        <h3 className="text-[1.05rem] font-bold text-white mb-[0.5rem] tracking-wide">
          {service.title}
        </h3>
        <p className="text-[0.82rem] leading-[1.45] text-[rgba(255,255,255,0.78)] mb-4 line-clamp-2">
          {service.tagline}
        </p>
      </div>

      <motion.button
        onClick={(e) => {
          e.stopPropagation();
          onClick(service);
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-10 mt-auto mx-auto py-2 px-5 rounded-[12px] bg-neon-blue font-bold text-black flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] transition-all group/btn w-[86%] max-w-[250px]"
      >
        <span className="relative z-10 text-[0.72rem] tracking-wide uppercase">{service.ctaLabel || "Unlock Details"}</span>
      </motion.button>
    </motion.div>
  );
};

export default ServiceCard;
