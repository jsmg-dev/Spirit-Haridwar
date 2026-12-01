import { useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { CAMP_IMAGES } from '../data/campData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  checkIn: string;
  checkOut: string;
  tents: number;
  guests: number;
  onChangeCheckIn: (val: string) => void;
  onChangeCheckOut: (val: string) => void;
  onChangeTents: (val: number) => void;
  onChangeGuests: (val: number) => void;
  onCheckAvailability: () => void;
}

export function HeroSection({
  checkIn,
  checkOut,
  tents,
  guests,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeTents,
  onChangeGuests,
  onCheckAvailability,
}: HeroSectionProps) {
  const [atmosphere, setAtmosphere] = useState<'twilight' | 'morning'>('twilight');

  const activePhoto =
    atmosphere === 'twilight'
      ? {
          src: CAMP_IMAGES.twilightCamp,
          alt: 'Spirit Desert Camp Haridwar at twilight with illuminated white Swiss luxury tents and lantern-lit sandy pathways',
          label: 'Evening Lantern Courtyard',
        }
      : {
          src: CAMP_IMAGES.daylightCamp,
          alt: 'Spirit Desert Camp Haridwar in morning sunlight showing rows of crisp white scalloped Swiss canvas tents on wooden decks',
          label: 'Morning Swiss Canvas Row',
        };

  return (
    <section id="top" className="bg-[#151B26]">
      {/* Architectural Full-Bleed Visual Frame */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            loading="eager"
            fallbackTitle="Spirit Desert Camp — Haridwar"
            className="w-full h-full object-cover object-center transition-opacity duration-500"
          />
          {/* Measured editorial contrast scrim guaranteeing >= 4.5:1 legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E131D]/92 via-[#0E131D]/52 to-[#0E131D]/28" />
        </div>

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 pb-12 lg:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#E3C184] mb-4">
                Haridwar, Uttarakhand <span aria-hidden="true">·</span> Luxury Swiss Canvas Tents{' '}
                <span aria-hidden="true">·</span> Near Ganga Ghats
              </p>

              <h1
                className="font-display font-medium text-white leading-[1.06] tracking-[-0.01em] mb-5"
                style={{
                  fontSize: 'clamp(2.5rem, 4.8vw, 4.15rem)',
                  textWrap: 'balance',
                }}
              >
                Canvas Luxury on the Sacred Sands of Haridwar
              </h1>

              <p className="text-[15px] sm:text-base text-[#E2E4E9] leading-relaxed max-w-xl mb-8">
                Spirit Desert Camp brings Rajasthan&apos;s timeless Swiss tent craftsmanship to the
                tranquil outskirts of Haridwar — spacious double-layered canvas suites with attached
                en-suite bathrooms, wooden verandas, and lantern-lit evenings minutes from Har Ki
                Pauri.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onCheckAvailability}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#151B26] bg-[#E3C184] hover:bg-[#EED3A1] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C184]"
                >
                  <span>Reserve Your Stay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#gallery"
                  className="text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors whitespace-nowrap shrink-0 py-2"
                >
                  Explore Camp Photos
                </a>
              </div>
            </div>

            {/* Interactive Day / Twilight View Switcher */}
            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <span className="text-xs text-[#D1D5DF] tracking-wide">
                Viewing: {activePhoto.label}
              </span>
              <div
                role="group"
                aria-label="Toggle camp atmosphere photo"
                className="inline-flex items-center p-1 bg-[#0E131D]/75 backdrop-blur-md border border-white/15 rounded-sm"
              >
                <button
                  type="button"
                  onClick={() => setAtmosphere('twilight')}
                  aria-pressed={atmosphere === 'twilight'}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    atmosphere === 'twilight'
                      ? 'bg-white text-[#151B26]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Twilight Camp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAtmosphere('morning')}
                  aria-pressed={atmosphere === 'morning'}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    atmosphere === 'morning'
                      ? 'bg-white text-[#151B26]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Morning View</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Stay Estimator Strip Below Hero */}
      <div className="bg-white border-b border-[#E4E4DF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onCheckAvailability();
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="hero-checkin" className="text-xs font-medium text-[#5A606D]">
                Check-in Date
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => onChangeCheckIn(e.target.value)}
                className="h-11 px-3 text-sm text-[#181A1F] bg-[#FAFAF9] border border-[#DCDCD6] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="hero-checkout" className="text-xs font-medium text-[#5A606D]">
                Check-out Date
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => onChangeCheckOut(e.target.value)}
                className="h-11 px-3 text-sm text-[#181A1F] bg-[#FAFAF9] border border-[#DCDCD6] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="hero-tents" className="text-xs font-medium text-[#5A606D]">
                Swiss Tents
              </label>
              <select
                id="hero-tents"
                value={tents}
                onChange={(e) => onChangeTents(Number(e.target.value))}
                className="h-11 px-3 text-sm text-[#181A1F] bg-[#FAFAF9] border border-[#DCDCD6] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Luxury Tent' : 'Luxury Tents'}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="hero-guests" className="text-xs font-medium text-[#5A606D]">
                Guests
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => onChangeGuests(Number(e.target.value))}
                className="h-11 px-3 text-sm text-[#181A1F] bg-[#FAFAF9] border border-[#DCDCD6] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="h-11 px-5 text-sm font-medium text-white bg-[#151B26] hover:bg-[#9A651F] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A651F]"
            >
              Check Tariff & Book
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
