import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ContentProvider, useContent } from './context/ContentContext';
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

const AdminPanel = lazy(() => import('./admin/AdminPanel'));

function isAdminLocation() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  const search = new URLSearchParams(window.location.search);
  return path === '/admin' || hash === '#admin' || search.has('admin');
}

function PublicPortfolio() {
  const { content } = useContent();
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const voiceover = useVoiceover();
  const audioSrc = content?.siteConfig?.voiceoverAudio || '/media/tagline-voice.mp3';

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
    <div className="min-h-screen bg-[#faf9f6] text-[#1c1917] selection:bg-[#cda24f] selection:text-stone-950">

      {/* Hidden Audio Element for Pre-Recorded Studio Voice with Autoplay */}
      <audio
        ref={voiceover.audioRef}
        src={audioSrc}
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
  );
}

export default function App() {
  const [adminRoute, setAdminRoute] = useState(() => isAdminLocation());

  useEffect(() => {
    const syncRoute = () => setAdminRoute(isAdminLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleBackToSite = () => {
    window.history.pushState(null, '', '/');
    setAdminRoute(false);
  };

  return (
    <ContentProvider>
      {adminRoute ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#f0f0f1] flex items-center justify-center text-sm text-[#50575e] font-sans">
              Loading Admin Panel...
            </div>
          }
        >
          <AdminPanel onBackToSite={handleBackToSite} />
        </Suspense>
      ) : (
        <PublicPortfolio />
      )}
    </ContentProvider>
  );
}
