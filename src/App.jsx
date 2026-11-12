import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import ScienceProcess from './components/ScienceProcess';
import KidsWashGo from './components/KidsWashGo';
import PortfolioShowcase from './components/PortfolioShowcase';
import VideoShowcase from './components/VideoShowcase';
import TestimonialsWall from './components/TestimonialsWall';
import NotebookStory from './components/NotebookStory';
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

  const handlePlayVideo = () => {
    const el = document.getElementById('video-proof');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0c0d] text-[#f5efe6] selection:bg-[#e05a85] selection:text-white">
      
      {/* Top Fixed Navbar */}
      <Navbar onOpenCard={() => setCardModalOpen(true)} />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section (No repetitive banner, natural editorial layout) */}
        <Hero onOpenCard={() => setCardModalOpen(true)} />

        {/* 2. The Problems / Struggles directly from infos.txt */}
        <PainPoints />

        {/* 3. The Science & Glyoxylic Formula Breakdown */}
        <ScienceProcess />

        {/* 4. Client WhatsApp Requirement: Kids and Wash-n-Go Headline Section */}
        <KidsWashGo onSelectImage={(src) => setPreviewImage(src)} />

        {/* 5. Complete 18-Photo Portfolio Showcase (Includes the 8 split photos as real hairstyles!) */}
        <PortfolioShowcase onSelectImage={(src) => setPreviewImage(src)} />

        {/* 6. Video Proof (Adia's Video Review & Salon Blowout Video) */}
        <VideoShowcase />

        {/* 7. Client Reviews & Authentic WhatsApp Text Receipts */}
        <TestimonialsWall 
          onSelectImage={(src) => setPreviewImage(src)} 
          onPlayVideo={handlePlayVideo} 
        />

        {/* 8. Notebook Vision & Brand Identity Breakdown */}
        <NotebookStory onSelectImage={(src) => setPreviewImage(src)} />

        {/* 9. Booking Section (Form + WhatsApp + Direct Phone Call) */}
        <BookingCTA onOpenCard={() => setCardModalOpen(true)} />

        {/* 10. Frequently Asked Questions */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onOpenCard={() => setCardModalOpen(true)} />

      {/* Persistent Mobile Bottom Action Bar */}
      <FloatingBar onOpenCard={() => setCardModalOpen(true)} />

      {/* Digital Business Card Modal for Text / SMS Responses */}
      <DigitalBusinessCardModal 
        isOpen={cardModalOpen} 
        onClose={handleCloseCard} 
      />

      {/* Lightbox Preview Modal for all photos & receipts */}
      <ImageModal 
        imageSrc={previewImage} 
        onClose={() => setPreviewImage(null)} 
      />

    </div>
  );
}
