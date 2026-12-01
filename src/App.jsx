import React, { useState, useEffect } from 'react';
import { ContentProvider } from './context/ContentContext';
import VisualStudioDrawer from './components/VisualStudioDrawer';
import AdminEditorToolbar from './components/AdminEditorToolbar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import PromoVideoSection from './components/PromoVideoSection';
import ContactInterval from './components/ContactInterval';
import PastedTestimonials from './components/PastedTestimonials';
import TreatmentExpectations from './components/TreatmentExpectations';
import FeaturedOneYearSection from './components/FeaturedOneYearSection';
import TransformationsAndReviews from './components/TransformationsAndReviews';
import Questionnaire from './components/Questionnaire';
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

        {/* Hidden Audio Element for Pre-Recorded Studio Voice with Autoplay */}
        <audio
          ref={voiceover.audioRef}
          src="/media/tagline-voice.mp3"
          preload="auto"
          autoPlay
          playsInline
        />

        {/* 1. Top Fixed Navigation */}
        <Navbar onOpenCard={() => setCardModalOpen(true)} />

        {/* Main Flow */}
        <main className='mt-[88px] sm:mt-[100px]'>
          {/* PDF Pages 1 & 2 + Horizontal Promo Video */}
          <Hero />

          {/* PDF Page 4: "Ladies, can you relate to any of these struggles?" */}
          <PainPoints />

          {/* Vertical Texture Video with Context (Right after Struggles) */}
          <PromoVideoSection />

          {/* Contact Interval 1 */}
          <ContactInterval />

          {/* Pasted Testimonials (PDF Pages 5, 6+7, 8) */}
          <PastedTestimonials />

          {/* PDF Pages 9-12, 15 (with Page 10 on #3, Page 14 on #4, Page 12 testimony on #5) */}
          <TreatmentExpectations />

          {/* Individual Section: PDF Page 16 (1-Year Transformation) */}
          <FeaturedOneYearSection />

          {/* Testimonial Slider (with title & closing quote) + Transformations Slideshow */}
          <TransformationsAndReviews />

          {/* Contact Interval 2 (Near Testimonial section) */}
          <ContactInterval />

          {/* Hair Consultation Questionnaire */}
          <Questionnaire />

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
