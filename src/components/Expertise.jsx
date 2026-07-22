import React, { useState, useEffect } from 'react';
import ServiceModal from './ServiceModal';

const Expertise = ({ services, sectionTitle, sectionId, badgeText }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ==========================================
  // NEW: Freeze background scroll when modal opens
  // ==========================================
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'; // Locks the background
    } else {
      document.body.style.overflow = 'unset';  // Unlocks the background
    }

    // Cleanup in case the user navigates away while it's open
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);
  // ==========================================

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id={sectionId} className="expertise-section relative z-50 py-12 md:py-14 container mx-auto px-5 md:px-10 bg-transparent pointer-events-auto items-center w-full" style={{ visibility: 'hidden', pointerEvents: 'none' }}>
      {/* Cards and copy temporarily hidden so the horizontal rail keeps its structure only. */}
      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
      />
    </section>
  );
};

export default Expertise;
