import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/campData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  externalLightboxSrc: string | null;
  onClearExternalLightbox: () => void;
}

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos (5)' },
  { id: 'exterior', label: 'Camp Grounds' },
  { id: 'interior', label: 'Tent Interiors' },
  { id: 'bath', label: 'En-Suite Bath' },
];

export function GallerySection({
  externalLightboxSrc,
  onClearExternalLightbox,
}: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] =
    category === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === category);

  useEffect(() => {
    if (!externalLightboxSrc) return;
    const foundIndex = GALLERY_PHOTOS.findIndex((p) => p.src === externalLightboxSrc);
    if (foundIndex >= 0) {
      setCategory('all');
      setLightboxIndex(foundIndex);
    }
    onClearExternalLightbox();
  }, [externalLightboxSrc, onClearExternalLightbox]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-t border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#7A6340] mb-2.5">
              Real Camp Photography <span aria-hidden="true">·</span> Unedited Property Views
            </p>
            <h2
              className="font-display text-3xl sm:text-[2.6rem] font-medium text-[#151B26] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Life at Spirit Desert Camp, Haridwar
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter camp photographs"
            className="inline-flex items-center gap-1 p-1 bg-[#F2F2EF] rounded-sm self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9A651F] ${
                    isActive
                      ? 'bg-white text-[#151B26] shadow-xs'
                      : 'text-[#545965] hover:text-[#151B26]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            category === 'all' ? 'md:grid-cols-12' : 'md:grid-cols-2'
          }`}
        >
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className={`group flex flex-col ${
                category === 'all' ? photo.aspectClass : 'aspect-[4/3]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full-size view of ${photo.title}`}
                className="relative flex-1 w-full overflow-hidden rounded-sm bg-[#19202C] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A651F]"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm bg-[#0E131D]/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="pt-3.5 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-xl font-medium text-[#151B26]">
                    {photo.title}
                  </span>
                  <span className="text-xs text-[#6B717D] whitespace-nowrap shrink-0">
                    {photo.categoryLabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#5A606D] leading-relaxed">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0D111A]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between text-white max-w-[1280px] w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs sm:text-sm text-[#D1D5DF] tabular-nums">
              {lightboxIndex + 1} / {visiblePhotos.length} <span aria-hidden="true">·</span>{' '}
              {activePhoto.categoryLabel}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded-sm transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-[1280px] w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {visiblePhotos.length > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                  )
                }
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-sm bg-[#0D111A]/80 hover:bg-[#9A651F] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-full object-contain rounded-sm"
            />

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-sm bg-[#0D111A]/80 hover:bg-[#9A651F] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="max-w-2xl mx-auto text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl font-medium mb-1">{activePhoto.title}</p>
            <p className="text-xs sm:text-sm text-[#C8CDD8]">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
