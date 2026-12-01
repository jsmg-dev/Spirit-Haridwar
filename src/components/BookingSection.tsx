import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Phone, Mail, MapPin } from 'lucide-react';
import { STAY_PLANS, type StayPlanId } from '../data/campData';

interface BookingSectionProps {
  selectedPlan: StayPlanId;
  onSelectPlan: (planId: StayPlanId) => void;
  checkIn: string;
  checkOut: string;
  tents: number;
  guests: number;
  onChangeCheckIn: (val: string) => void;
  onChangeCheckOut: (val: string) => void;
  onChangeTents: (val: number) => void;
  onChangeGuests: (val: number) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  dates?: string;
}

interface ConfirmedBooking {
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  planName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  tents: number;
  guests: number;
  extraMattresses: number;
  estimatedTotal: number;
  requests: string;
}

const EXTRA_MATTRESS_RATE = 950;
const GST_RATE = 0.12;

export function BookingSection({
  selectedPlan,
  onSelectPlan,
  checkIn,
  checkOut,
  tents,
  guests,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeTents,
  onChangeGuests,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [extraMattresses, setExtraMattresses] = useState(0);
  const [requests, setRequests] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const activePlan =
    STAY_PLANS.find((plan) => plan.id === selectedPlan) ?? STAY_PLANS[1];

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
    const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkIn, checkOut]);

  const effectiveTents = selectedPlan === 'retreat' ? Math.max(tents, 3) : tents;
  const tentSubtotal = activePlan.pricePerNight * effectiveTents * nights;
  const mattressSubtotal = extraMattresses * EXTRA_MATTRESS_RATE * nights;
  const preTaxSubtotal = tentSubtotal + mattressSubtotal;
  const gstAmount = Math.round(preTaxSubtotal * GST_RATE);
  const grandTotal = preTaxSubtotal + gstAmount;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the primary guest name.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (with optional +91).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for booking confirmation.';
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      nextErrors.dates = 'Check-out date must be at least one night after check-in.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmed({
      reference: `SDC-HDW-${randomCode}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      planName: activePlan.name,
      checkIn,
      checkOut,
      nights,
      tents: effectiveTents,
      guests,
      extraMattresses,
      estimatedTotal: grandTotal,
      requests: requests.trim(),
    });
  };

  const handleCopySummary = async () => {
    if (!confirmed) return;
    const summaryText = [
      `Spirit Desert Camp — Haridwar Booking Inquiry`,
      `Ref: ${confirmed.reference}`,
      `Guest: ${confirmed.fullName} (${confirmed.phone})`,
      `Plan: ${confirmed.planName}`,
      `Dates: ${confirmed.checkIn} to ${confirmed.checkOut} (${confirmed.nights} nights)`,
      `Allocation: ${confirmed.tents} Swiss Tent(s), ${confirmed.guests} Guest(s)${
        confirmed.extraMattresses > 0 ? `, ${confirmed.extraMattresses} Extra Mattress(es)` : ''
      }`,
      `Estimated Tariff (incl. GST): ₹${confirmed.estimatedTotal.toLocaleString('en-IN')}`,
      confirmed.requests ? `Notes: ${confirmed.requests}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book" className="py-20 lg:py-28 bg-[#151B26] text-white scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#E3C184] mb-2.5">
            Direct Camp Reservations <span aria-hidden="true">·</span> Zero Platform Commission
          </p>
          <h2
            className="font-display text-3xl sm:text-[2.7rem] font-medium text-white leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Reserve Your Swiss Tent in Haridwar
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Live Tariff Breakdown & Direct Desk Contact */}
          <div className="lg:col-span-5 bg-[#1C2331] border border-white/10 rounded-sm p-7 sm:p-8">
            <p className="text-xs font-semibold text-[#E3C184] mb-1">Estimated Stay Summary</p>
            <h3 className="font-display text-2xl font-medium text-white mb-5">
              {activePlan.name}
            </h3>

            <dl className="space-y-3.5 text-sm border-t border-white/10 pt-5 tabular-nums">
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8C0CF]">Dates</dt>
                <dd className="text-white font-medium text-right">
                  {checkIn} to {checkOut} ({nights} {nights === 1 ? 'night' : 'nights'})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8C0CF]">
                  {effectiveTents} Swiss {effectiveTents === 1 ? 'Tent' : 'Tents'} ×{' '}
                  ₹{activePlan.pricePerNight.toLocaleString('en-IN')} × {nights}n
                </dt>
                <dd className="text-white">₹{tentSubtotal.toLocaleString('en-IN')}</dd>
              </div>
              {extraMattresses > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#B8C0CF]">
                    {extraMattresses} Extra {extraMattresses === 1 ? 'Mattress' : 'Mattresses'} ×{' '}
                    ₹{EXTRA_MATTRESS_RATE} × {nights}n
                  </dt>
                  <dd className="text-white">₹{mattressSubtotal.toLocaleString('en-IN')}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8C0CF]">GST (12%)</dt>
                <dd className="text-white">₹{gstAmount.toLocaleString('en-IN')}</dd>
              </div>
              <div className="flex justify-between gap-4 pt-4 border-t border-white/15 text-base font-semibold">
                <dt className="text-white">Estimated Total</dt>
                <dd className="text-[#E3C184] text-xl">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>

            {selectedPlan === 'retreat' && tents < 3 && (
              <p className="mt-4 text-xs text-[#E3C184]">
                Group Enclosure tariff applies a minimum of 3 adjacent Swiss tents (adjusted above).
              </p>
            )}

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-sm">
              <p className="text-xs font-semibold text-white">Haridwar Reservation Desk</p>
              <div className="flex items-start gap-3 text-[#CFD5E2]">
                <MapPin className="w-4 h-4 text-[#E3C184] mt-0.5 shrink-0" />
                <span>Spirit Desert Camp, Ganga Corridor, Haridwar, Uttarakhand 249401</span>
              </div>
              <div className="flex items-center gap-3 text-[#CFD5E2] tabular-nums">
                <Phone className="w-4 h-4 text-[#E3C184] shrink-0" />
                <span>+91 98290 00000 · Daily 8:00 AM – 10:00 PM IST</span>
              </div>
              <div className="flex items-center gap-3 text-[#CFD5E2]">
                <Mail className="w-4 h-4 text-[#E3C184] shrink-0" />
                <span>reservations@spiritdesertcamp.com</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Booking Form */}
          <div className="lg:col-span-7 bg-white text-[#181A1F] rounded-sm p-7 sm:p-9">
            {confirmed ? (
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1F6A43] mb-3">
                  <Check className="w-4 h-4" />
                  <span>Reservation Inquiry Recorded · Ref {confirmed.reference}</span>
                </div>
                <h3 className="font-display text-3xl font-medium text-[#151B26] mb-3">
                  Thank you, {confirmed.fullName}
                </h3>
                <p className="text-sm text-[#4A4F5A] leading-relaxed mb-7">
                  Our Haridwar camp coordinator has logged your Swiss tent availability request for{' '}
                  <strong className="font-semibold text-[#151B26]">
                    {confirmed.checkIn} to {confirmed.checkOut}
                  </strong>
                  . We will confirm final tent allocation on{' '}
                  <span className="tabular-nums font-medium">{confirmed.phone}</span> and{' '}
                  <span className="font-medium">{confirmed.email}</span> shortly.
                </p>

                <div className="bg-[#FAFAF9] border border-[#E5E4DF] rounded-sm p-5 mb-7 text-sm space-y-2 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#5A606D]">Reference Code</span>
                    <span className="font-semibold text-[#151B26]">{confirmed.reference}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A606D]">Selected Plan</span>
                    <span className="font-medium text-[#151B26] text-right">
                      {confirmed.planName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A606D]">Accommodation</span>
                    <span className="font-medium text-[#151B26]">
                      {confirmed.tents} Tent(s) · {confirmed.guests} Guest(s)
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E5E4DF]">
                    <span className="text-[#5A606D]">Estimated Tariff (incl. GST)</span>
                    <span className="font-semibold text-[#151B26]">
                      ₹{confirmed.estimatedTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#151B26] hover:bg-[#9A651F] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Booking Summary Copied' : 'Copy Booking Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#474C57] hover:text-[#151B26] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Modify Reservation Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm focus:outline-none focus:border-[#9A651F]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-phone"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="book-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-email"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm focus:outline-none focus:border-[#9A651F]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-plan"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Stay Package
                    </label>
                    <select
                      id="book-plan"
                      value={selectedPlan}
                      onChange={(e) => onSelectPlan(e.target.value as StayPlanId)}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm focus:outline-none focus:border-[#9A651F]"
                    >
                      {STAY_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} (₹{plan.pricePerNight.toLocaleString('en-IN')}/night)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-checkin"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Check-in Date
                    </label>
                    <input
                      id="book-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => onChangeCheckIn(e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="book-checkout"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Check-out Date
                    </label>
                    <input
                      id="book-checkout"
                      type="date"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => onChangeCheckOut(e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    />
                  </div>
                </div>
                {errors.dates && (
                  <p className="text-xs text-[#B42318] -mt-2">{errors.dates}</p>
                )}

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="book-tents"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Tents
                    </label>
                    <select
                      id="book-tents"
                      value={tents}
                      onChange={(e) => onChangeTents(Number(e.target.value))}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="book-guests"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="book-guests"
                      value={guests}
                      onChange={(e) => onChangeGuests(Number(e.target.value))}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="book-mattress"
                      className="block text-xs font-medium text-[#474C57] mb-1.5"
                    >
                      Extra Mattress
                    </label>
                    <select
                      id="book-mattress"
                      value={extraMattresses}
                      onChange={(e) => setExtraMattresses(Number(e.target.value))}
                      className="w-full h-11 px-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm tabular-nums focus:outline-none focus:border-[#9A651F]"
                    >
                      {[0, 1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-notes"
                    className="block text-xs font-medium text-[#474C57] mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="book-notes"
                    rows={3}
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="e.g. Jain Sattvic meals, Har Ki Pauri evening cab, adjacent family tents, or senior-friendly front row"
                    className="w-full p-3 text-sm bg-[#FAFAF9] border border-[#D8D8D2] rounded-sm focus:outline-none focus:border-[#9A651F] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5A606D]">
                    No advance payment charged online. Pay after availability confirmation.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#151B26] hover:bg-[#9A651F] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A651F]"
                  >
                    Request Tent Availability
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
