export function Footer() {
  return (
    <footer className="bg-[#0F141D] text-[#A8B0C0] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-semibold text-white tracking-tight"
            >
              Spirit Desert Camp
            </a>
            <p className="text-xs text-[#8E96A7] mt-1.5">
              Luxury Swiss Canvas Tent Resort · Haridwar, Uttarakhand
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
            <a href="#tents" className="hover:text-white transition-colors whitespace-nowrap">
              Swiss Tents
            </a>
            <a href="#gallery" className="hover:text-white transition-colors whitespace-nowrap">
              Photo Gallery
            </a>
            <a href="#experiences" className="hover:text-white transition-colors whitespace-nowrap">
              Experiences
            </a>
            <a href="#location" className="hover:text-white transition-colors whitespace-nowrap">
              Location
            </a>
            <a href="#book" className="hover:text-white transition-colors whitespace-nowrap">
              Reservations
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7E8696]">
          <p>© {new Date().getFullYear()} Spirit Desert Camp, Haridwar. All rights reserved.</p>
          <p className="tabular-nums">Check-in 12:00 PM · Check-out 10:00 AM · Pure Vegetarian Kitchen</p>
        </div>
      </div>
    </footer>
  );
}
