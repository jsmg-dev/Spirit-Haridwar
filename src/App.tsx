import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TentShowcaseSection } from './components/TentShowcaseSection';
import { GallerySection } from './components/GallerySection';
import { HaridwarSection } from './components/HaridwarSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import type { StayPlanId } from './data/campData';

function formatOffsetDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [checkIn, setCheckIn] = useState<string>(() => formatOffsetDate(7));
  const [checkOut, setCheckOut] = useState<string>(() => formatOffsetDate(9));
  const [tents, setTents] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);
  const [selectedPlan, setSelectedPlan] = useState<StayPlanId>('map');
  const [externalLightboxSrc, setExternalLightboxSrc] = useState<string | null>(null);

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && checkOut && new Date(checkOut) <= new Date(nextCheckIn)) {
      const nextDate = new Date(nextCheckIn);
      nextDate.setDate(nextDate.getDate() + 1);
      const y = nextDate.getFullYear();
      const m = String(nextDate.getMonth() + 1).padStart(2, '0');
      const d = String(nextDate.getDate()).padStart(2, '0');
      setCheckOut(`${y}-${m}-${d}`);
    }
  };

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPlanAndBook = useCallback(
    (planId: StayPlanId) => {
      setSelectedPlan(planId);
      if (planId === 'retreat') {
        setTents((prev) => Math.max(prev, 3));
      }
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleClearExternalLightbox = useCallback(() => {
    setExternalLightboxSrc(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#181A1F]">
      <Header onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection
          checkIn={checkIn}
          checkOut={checkOut}
          tents={tents}
          guests={guests}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={setCheckOut}
          onChangeTents={setTents}
          onChangeGuests={setGuests}
          onCheckAvailability={scrollToBooking}
        />

        <TentShowcaseSection
          selectedPlan={selectedPlan}
          onSelectPlan={handleSelectPlanAndBook}
          onOpenLightboxForSrc={setExternalLightboxSrc}
        />

        <GallerySection
          externalLightboxSrc={externalLightboxSrc}
          onClearExternalLightbox={handleClearExternalLightbox}
        />

        <HaridwarSection />

        <BookingSection
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
          checkIn={checkIn}
          checkOut={checkOut}
          tents={tents}
          guests={guests}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={setCheckOut}
          onChangeTents={setTents}
          onChangeGuests={setGuests}
        />
      </main>

      <Footer />
    </div>
  );
}
