import React, { useState, useEffect } from 'react';
import { ContentProvider } from './context/ContentContext';
import VisualStudioDrawer from './components/VisualStudioDrawer';
import AdminEditorToolbar from './components/AdminEditorToolbar';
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
import FloatingAudioButton from './components/FloatingAudioButton';
import DigitalBusinessCardModal from './components/DigitalBusinessCardModal';
import ImageModal from './components/ImageModal';
import { useVoiceover } from './hooks/useVoiceover';

export default function App() {
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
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

        {/* Hidden Audio Element for Pre-Recorded Studio Voice with Autoplay on Load */}
        <audio
          ref={voiceover.audioRef}
          src="/media/tagline-voice.mp3"
          preload="auto"
          autoPlay
          playsInline
        />

        {/* 1. Top Fixed Navigation */}
        <Navbar onOpenCard={() => setCardModalOpen(true)} />

        {/* Main Flow: Exactly following Clint's requested structure */}
        <main className='mt-[100px]'>
          {/* Step 1: Hero Section with Tagline & "Powered by" */}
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

        {/* Lightbox Preview Modal for Zooming Photos & Receipts */}
        <ImageModal
          imageSrc={previewImage}
          onClose={() => setPreviewImage(null)}
        />

      </div>
    </ContentProvider>
  );
}
