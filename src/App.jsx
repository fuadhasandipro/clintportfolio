import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import TransformationsAndReviews from './components/TransformationsAndReviews';
import Questionnaire from './components/Questionnaire';
import TreatmentExpectations from './components/TreatmentExpectations';
import BookingCTA from './components/BookingCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingBar from './components/FloatingBar';
import DigitalBusinessCardModal from './components/DigitalBusinessCardModal';
import ImageModal from './components/ImageModal';

export default function App() {
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  // Check URL hash for #card
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#card') {
        setCardModalOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleCloseCard = () => {
    setCardModalOpen(false);
    if (window.location.hash === '#card') {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1c1917] selection:bg-[#991b1b] selection:text-white">
      
      {/* 1. Top Fixed Navigation */}
      <Navbar onOpenCard={() => setCardModalOpen(true)} />

      {/* Main Flow: Exactly following Clint's requested structure */}
      <main>
        {/* Step 1: Hero Section with Voiceover Audio Player, Tagline & "Powered by" */}
        <Hero onOpenCard={() => setCardModalOpen(true)} />

        {/* Step 2: Under the Tagline - Problems / Pain Points: "Ladies, do you identify with any of these?" */}
        <PainPoints />

        {/* Step 3: Testimonials, Video Proof & Transformations (Including new assets & Sarai) */}
        <TransformationsAndReviews onSelectImage={(src) => setPreviewImage(src)} />

        {/* Step 4: Quick / Simple Hair Consultation Questionnaire */}
        <Questionnaire />

        {/* Step 5: What can you expect after your "Treatment!!" */}
        <TreatmentExpectations />

        {/* Step 6: Booking CTA & Direct Specialist Contact */}
        <BookingCTA onOpenCard={() => setCardModalOpen(true)} />

        {/* Step 7: Clear & Honest FAQs */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onOpenCard={() => setCardModalOpen(true)} />

      {/* Persistent Mobile Bottom Action Bar */}
      <FloatingBar onOpenCard={() => setCardModalOpen(true)} />

      {/* Digital Business Card Modal */}
      <DigitalBusinessCardModal 
        isOpen={cardModalOpen} 
        onClose={handleCloseCard} 
      />

      {/* Lightbox Preview Modal for Zooming Photos & Receipts */}
      <ImageModal 
        imageSrc={previewImage} 
        onClose={() => setPreviewImage(null)} 
      />

    </div>
  );
}
