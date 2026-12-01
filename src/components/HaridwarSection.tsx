import { CAMP_EXPERIENCES, HARIDWAR_DISTANCES } from '../data/campData';

export function HaridwarSection() {
  return (
    <section
      id="experiences"
      className="py-20 lg:py-28 bg-[#F4F3F0] border-t border-[#E5E4DF]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Haridwar Camp Experiences */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#7A6340] mb-2.5">
              Camp Rhythm <span aria-hidden="true">·</span> Spiritual &amp; Outdoor Experiences
            </p>
            <h2
              className="font-display text-3xl sm:text-[2.5rem] font-medium text-[#151B26] leading-[1.12] mb-10"
              style={{ textWrap: 'balance' }}
            >
              Peaceful Evenings After the Sacred Ghats
            </h2>

            <div className="divide-y divide-[#DFDDD6] border-t border-b border-[#DFDDD6]">
              {CAMP_EXPERIENCES.map((exp) => (
                <article key={exp.number} className="py-6 first:pt-6 last:pb-6">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-display text-2xl font-medium text-[#151B26]">
                      {exp.number}. {exp.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#7A6340] mb-2.5">{exp.timing}</p>
                  <p className="text-sm sm:text-[15px] text-[#474C57] leading-relaxed">
                    {exp.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Haridwar Location & Distance Ledger */}
          <div id="location" className="lg:col-span-6 lg:pt-2 scroll-mt-24">
            <div className="bg-white border border-[#E4E3DD] rounded-sm p-7 sm:p-9">
              <p className="text-xs font-medium text-[#7A6340] mb-2">
                Location &amp; Connectivity <span aria-hidden="true">·</span> Haridwar, Uttarakhand
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#151B26] mb-3">
                Close to Har Ki Pauri, Away from Traffic
              </h3>
              <p className="text-sm text-[#545965] leading-relaxed mb-7">
                Set on open sandy grounds on the tranquil periphery of Haridwar along the Ganga
                corridor, Spirit Desert Camp provides direct road access for private cars and tour
                coaches with ample secured on-site parking.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E4DF] text-xs font-semibold text-[#5A606D]">
                      <th className="pb-3 pr-4 font-medium">Haridwar Landmark</th>
                      <th className="pb-3 px-3 font-medium text-right">Distance</th>
                      <th className="pb-3 pl-3 font-medium text-right">Drive</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEFE9] text-sm">
                    {HARIDWAR_DISTANCES.map((row) => (
                      <tr key={row.place}>
                        <td className="py-3.5 pr-4">
                          <span className="font-medium text-[#181A1F] block">{row.place}</span>
                          <span className="text-xs text-[#6B717D]">{row.category}</span>
                        </td>
                        <td className="py-3.5 px-3 text-right text-[#393E48] tabular-nums whitespace-nowrap">
                          {row.distance}
                        </td>
                        <td className="py-3.5 pl-3 text-right font-medium text-[#151B26] tabular-nums whitespace-nowrap">
                          {row.driveTime}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 pt-6 border-t border-[#ECEBE6] grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#151B26] mb-1">Camp Essentials</p>
                  <p className="text-xs text-[#545965] leading-relaxed">
                    24-hour perimeter security, power backup, pure vegetarian kitchen, hot bathing
                    water, and dedicated driver rest zone.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#151B26] mb-1">Check-In &amp; ID Policy</p>
                  <p className="text-xs text-[#545965] leading-relaxed tabular-nums">
                    Check-in 12:00 PM · Check-out 10:00 AM. Valid government photo ID (Aadhaar,
                    Passport, or Driving Licence) required for all adult guests.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
