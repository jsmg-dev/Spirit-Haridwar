import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { STAY_PLANS, TENT_SPACE_VIEWS, type StayPlanId } from '../data/campData';
import { ResilientImage } from './ResilientImage';

interface TentShowcaseSectionProps {
  selectedPlan: StayPlanId;
  onSelectPlan: (planId: StayPlanId) => void;
  onOpenLightboxForSrc: (src: string) => void;
}

export function TentShowcaseSection({
  selectedPlan,
  onSelectPlan,
  onOpenLightboxForSrc,
}: TentShowcaseSectionProps) {
  const [activeSpaceId, setActiveSpaceId] = useState<string>(TENT_SPACE_VIEWS[0].id);

  const activeSpace =
    TENT_SPACE_VIEWS.find((view) => view.id === activeSpaceId) ?? TENT_SPACE_VIEWS[0];

  return (
    <section id="tents" className="py-20 lg:py-28 bg-[#FAFAF9]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Space Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E4DF]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#7A6340] tracking-wide mb-2.5">
              Accommodation <span aria-hidden="true">·</span> 280 sq. ft. Swiss Canvas Suites
            </p>
            <h2
              className="font-display text-3xl sm:text-[2.6rem] font-medium text-[#151B26] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Inside Your Luxury Swiss Tent
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Inspect tent interior areas"
            className="inline-flex items-center gap-1 p-1 bg-[#EFEFED] rounded-sm self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {TENT_SPACE_VIEWS.map((view) => {
              const isActive = view.id === activeSpace.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSpaceId(view.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9A651F] ${
                    isActive
                      ? 'bg-white text-[#151B26] shadow-xs'
                      : 'text-[#545965] hover:text-[#151B26]'
                  }`}
                >
                  {view.number}. {view.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Interactive Tent Space Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10 items-stretch">
          {/* Dominant Real Photograph */}
          <div className="lg:col-span-7 flex">
            <button
              type="button"
              onClick={() => onOpenLightboxForSrc(activeSpace.image)}
              aria-label={`View larger photo of ${activeSpace.title}`}
              className="group relative w-full min-h-[300px] sm:min-h-[420px] lg:h-full overflow-hidden bg-[#1C222E] rounded-sm text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A651F]"
            >
              <ResilientImage
                src={activeSpace.image}
                alt={activeSpace.alt}
                fallbackTitle={activeSpace.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0E131D]/80 via-[#0E131D]/30 to-transparent flex items-end justify-between gap-4">
                <span className="text-xs sm:text-sm text-white/95 font-medium">
                  {activeSpace.number}. {activeSpace.title}
                </span>
                <span className="text-xs text-white/80 underline underline-offset-4 whitespace-nowrap shrink-0">
                  View Full Photo
                </span>
              </div>
            </button>
          </div>

          {/* Editorial Specifications Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E5E4DF] p-7 sm:p-9 rounded-sm">
            <div>
              <p className="text-xs text-[#6B717D] mb-2 tabular-nums">{activeSpace.dimensions}</p>
              <h3 className="font-display text-2xl sm:text-[1.9rem] font-medium text-[#151B26] leading-snug mb-4">
                {activeSpace.title}
              </h3>
              <p className="text-[15px] text-[#4A4F5A] leading-relaxed mb-7">
                {activeSpace.description}
              </p>

              <div className="border-t border-[#ECEBE6] pt-6">
                <p className="text-xs font-semibold text-[#151B26] mb-4">Included in Every Tent</p>
                <ul className="space-y-3">
                  {activeSpace.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#393E48] leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#9A651F] mt-0.5 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#ECEBE6] flex items-center justify-between gap-4 text-xs text-[#636874]">
              <span>All tents inspectable on arrival</span>
              <span className="tabular-nums">Check-in 12:00 PM · Out 10:00 AM</span>
            </div>
          </div>
        </div>

        {/* Stay Plans & Transparent Seasonal Tariffs */}
        <div className="mt-16 pt-14 border-t border-[#E5E4DF]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#7A6340] mb-2">
                Tariffs & Meal Plans <span aria-hidden="true">·</span> Direct Camp Rates
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#151B26]">
                Choose Your Haridwar Stay Plan
              </h3>
            </div>
            <p className="text-sm text-[#5A606D] max-w-md">
              Select a package below to pre-fill the reservation estimator with live per-night INR
              pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {STAY_PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between p-7 rounded-sm border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#151B26] text-white border-[#151B26]'
                      : 'bg-white text-[#181A1F] border-[#E5E4DF] hover:border-[#C4C1B8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-3">
                      <span className={isSelected ? 'text-[#E3C184]' : 'text-[#7A6340]'}>
                        Plan {plan.index} <span aria-hidden="true">·</span> {plan.occupancy}
                      </span>
                      {isSelected && (
                        <span className="text-[#E3C184] font-medium">Selected</span>
                      )}
                    </div>

                    <h4
                      className={`font-display text-2xl font-medium leading-snug mb-2 ${
                        isSelected ? 'text-white' : 'text-[#151B26]'
                      }`}
                    >
                      {plan.name}
                    </h4>

                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isSelected ? 'text-[#C8CDD8]' : 'text-[#5A606D]'
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div
                      className={`pb-6 mb-6 border-b ${
                        isSelected ? 'border-white/15' : 'border-[#ECEBE6]'
                      }`}
                    >
                      <div className="flex items-baseline gap-1.5 tabular-nums">
                        <span className="font-display text-4xl font-semibold">
                          ₹{plan.pricePerNight.toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`text-xs ${
                            isSelected ? 'text-[#B5BCCB]' : 'text-[#666C78]'
                          }`}
                        >
                          / tent / night + GST
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-7">
                      {plan.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className={`flex items-start gap-2.5 text-sm leading-snug ${
                            isSelected ? 'text-[#E4E7EE]' : 'text-[#393E48]'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isSelected ? 'text-[#E3C184]' : 'text-[#9A651F]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p
                      className={`text-xs mb-5 ${
                        isSelected ? 'text-[#AEB5C4]' : 'text-[#6B717D]'
                      }`}
                    >
                      {plan.note}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A651F] ${
                        isSelected
                          ? 'bg-[#E3C184] text-[#151B26] hover:bg-[#EED3A1]'
                          : 'bg-[#151B26] text-white hover:bg-[#9A651F]'
                      }`}
                    >
                      <span>{isSelected ? 'Proceed with This Plan' : 'Select This Plan'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
