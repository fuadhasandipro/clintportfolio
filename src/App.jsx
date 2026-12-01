import React, { useState, useEffect } from 'react';
import { ContentProvider } from './context/ContentContext';
import VisualStudioDrawer from './components/VisualStudioDrawer';
import AdminEditorToolbar from './components/AdminEditorToolbar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import ContactInterval from './components/ContactInterval';
import TransformationsAndReviews from './components/TransformationsAndReviews';
import PromoVideoSection from './components/PromoVideoSection';
import TreatmentExpectations from './components/TreatmentExpectations';
import BookingCTA from './components/BookingCTA';
import Footer from './components/Footer';
import FloatingBar from './components/FloatingBar';
import FloatingAudioButton from './components/FloatingAudioButton';
import DigitalBusinessCardModal from './components/DigitalBusinessCardModal';
import { useVoiceover } from './hooks/useVoiceover';

export default function App() {
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const voiceover = useVoiceover();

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
    <ContentProvider>
      <div className="min-h-screen bg-[#faf9f6] text-[#1c1917] selection:bg-[#cda24f] selection:text-stone-950">

        {/* Admin Professional Studio Drawer & Auth Gate */}
        <AdminEditorToolbar />
        <VisualStudioDrawer />

        {/* Hidden Audio Element for Pre-Recorded Studio Voice (Manual play only) */}
        <audio
          ref={voiceover.audioRef}
          src="/media/tagline-voice.mp3"
          preload="metadata"
          playsInline
        />

        {/* 1. Top Fixed Navigation */}
        <Navbar onOpenCard={() => setCardModalOpen(true)} />

        {/* Main Flow */}
        <main className='mt-[100px]'>
          {/* PDF Pages 1, 2 & 3 */}
          <Hero />

          {/* PDF Page 4 */}
          <PainPoints />

          {/* Contact Interval 1 */}
          <ContactInterval />

          {/* Pasted Testimonials (Pages 5, 6+7, 8) + Slider + Slideshow */}
          <TransformationsAndReviews />

          {/* Horizontal Promotional Video (with voiceover) */}
          <PromoVideoSection />

          {/* Contact Interval 2 */}
          <ContactInterval />

          {/* PDF Pages 9-12, 15 (with Page 14 attached to Page 11) */}
          <TreatmentExpectations />

          {/* WhatsApp Booking Form */}
          <BookingCTA onOpenCard={() => setCardModalOpen(true)} />
        </main>

        {/* Footer */}
        <Footer onOpenCard={() => setCardModalOpen(true)} />

        {/* Persistent Mobile Bottom Action Bar */}
        <FloatingBar onOpenCard={() => setCardModalOpen(true)} />

        {/* Floating Audio Play/Pause Button on Bottom Right */}
        <FloatingAudioButton
          isPlaying={voiceover.isPlaying}
          waitingForGesture={voiceover.waitingForGesture}
          togglePlay={voiceover.togglePlay}
          handleReset={voiceover.handleReset}
          currentTime={voiceover.currentTime}
          duration={voiceover.duration}
        />

        {/* Digital Business Card Modal */}
        <DigitalBusinessCardModal
          isOpen={cardModalOpen}
          onClose={handleCloseCard}
        />

      </div>
    </ContentProvider>
  );
}
