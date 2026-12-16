import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Cookie,
  Menu,
  ShoppingBag,
  Snowflake,
  Tag,
  X,
} from 'lucide-react';
import { formatRupiah, showcaseSlides, storeConfig } from '../data/products';
import FloatingToppings from './FloatingToppings';
import GabinShowcaseVisual from './GabinShowcaseVisual';

const navLinks = [
  { label: 'MENU', href: '#menu' },
  { label: 'PAKET HEMAT', href: '#paket-hemat' },
  { label: 'CARA PESAN', href: '#cara-pesan' },
  { label: 'FAQ', href: '#faq' },
];

export default function HeroShowcase({
  cartCount,
  onOpenCart,
  onOrderActiveItem,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState(null);
  const feedbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const total = showcaseSlides.length;
  const activeItem = showcaseSlides[activeIndex];
  const isJustAdded = justAddedId === activeItem.id;

  const handleOrderClick = () => {
    onOrderActiveItem(activeItem);
    setJustAddedId(activeItem.id);
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setJustAddedId(null);
    }, 1100);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const displayWordClass =
    activeItem.displayWord.length > 8
      ? 'text-[17vw] sm:text-[17vw] md:text-[15.5vw]'
      : 'text-[22vw] md:text-[18vw]';

  return (
    <motion.section
      id="top"
      initial={false}
      animate={{ backgroundColor: activeItem.heroBg }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden"
    >
      {/* Layer Belakang: Watermark Pattern + Spotlight + Giant Anton Word (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Subtle repeated background watermark texture */}
        <div className="font-anton absolute inset-0 flex flex-col items-center justify-center gap-2 leading-none text-white opacity-[0.055] select-none">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="text-[18vw] tracking-tight whitespace-nowrap uppercase sm:text-[13vw]"
            >
              {`${activeItem.displayWord} ${activeItem.displayWord} ${activeItem.displayWord}`}
            </div>
          ))}
        </div>

        {/* Center Radial Spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_36%,rgba(255,255,255,0)_66%)]" />

        {/* Giant White Anton Display Text behind product */}
        <div className="absolute inset-0 flex items-center justify-center px-2 pb-16 sm:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className={`font-anton leading-none tracking-tight text-white uppercase select-none ${displayWordClass}`}
            >
              {activeItem.displayWord}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Layer Dekoratif: Floating Toppings with DOF blur (z-10) */}
      <FloatingToppings toppingType={activeItem.toppingType} slideKey={activeItem.id} />

      {/* Transparent Top Navbar inside Hero (z-30) */}
      <header className="relative z-30 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-4 pb-2 sm:px-8 sm:pt-6">
          {/* Circular Badge Logo */}
          <a
            href="#top"
            className="group inline-flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FAF9F5]/85 bg-[#1E1510]/20 text-center text-white backdrop-blur-xs transition-transform duration-200 hover:scale-105 sm:h-14 sm:w-14"
            aria-label="Gabinest Beranda"
          >
            <span className="font-anton text-[10px] leading-none tracking-wide uppercase sm:text-[11px]">
              {storeConfig.brandName}
            </span>
            <span className="mt-0.5 text-[6px] font-bold tracking-[0.16em] text-white/85 uppercase sm:text-[7px]">
              ICE CREAM
            </span>
          </a>

          {/* Center Uppercase Links (Desktop) */}
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Navigasi utama"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-bold tracking-[0.18em] text-white/90 uppercase transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Cart Pill + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] font-extrabold tracking-wider text-[#1E1510] uppercase transition-transform duration-150 hover:scale-[1.03] active:scale-95 sm:px-4 sm:py-2.5"
              aria-label={`Buka keranjang (${cartCount} item)`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#1E1510]" />
              <span>KERANJANG</span>
              <motion.span
                key={cartCount}
                initial={{ scale: cartCount > 0 ? 1.35 : 1 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                className="inline-block"
              >
                ({cartCount})
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#1E1510]/20 text-white backdrop-blur-xs md:hidden"
              aria-label={mobileNavOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Links Popover */}
        {mobileNavOpen && (
          <div className="mx-4 mt-2 rounded-2xl border border-white/25 bg-[#1E1510]/90 p-3 backdrop-blur-md md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-xl border border-white/15 px-3 py-2 text-center text-[11px] font-bold tracking-widest text-white uppercase hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Layer Produk: 3-Item Depth Carousel with Drag/Swipe (z-20) */}
      <div className="relative z-20 flex flex-1 items-center justify-center pt-4 pb-2 sm:pt-6">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={handleDragEnd}
          className="relative flex h-[245px] w-full cursor-grab items-center justify-center active:cursor-grabbing sm:h-[320px] lg:h-[360px]"
        >
          {showcaseSlides.map((item, idx) => {
            const diff = (idx - activeIndex + total) % total;
            const isCenter = diff === 0;
            const isRight = diff === 1;
            const isLeft = diff === total - 1;
            const isHidden = !isCenter && !isRight && !isLeft;

            const xOffset = isCenter
              ? '0%'
              : isRight
                ? '116%'
                : isLeft
                  ? '-116%'
                  : '0%';

            const targetScale = isCenter ? 1 : isHidden ? 0.42 : 0.72;
            const targetOpacity = isCenter ? 1 : isHidden ? 0 : 0.85;
            const targetY = isCenter ? 0 : 28;
            const zOrder = isCenter ? 20 : isHidden ? 0 : 10;

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  x: xOffset,
                  y: targetY,
                  scale: targetScale,
                  opacity: targetOpacity,
                }}
                transition={{
                  opacity: { duration: 0.25 },
                  default: { type: 'spring', stiffness: 250, damping: 26 },
                }}
                style={{ zIndex: zOrder }}
                className={`absolute flex w-[210px] items-center justify-center sm:w-[275px] lg:w-[330px] ${
                  isHidden ? 'pointer-events-none' : ''
                }`}
              >
                {isCenter ? (
                  <div className="w-full select-none">
                    <GabinShowcaseVisual item={item} className="aspect-square w-full" />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Pilih ${item.name}`}
                    className="w-full cursor-pointer transition-transform duration-200 hover:scale-105 focus:outline-none"
                  >
                    <GabinShowcaseVisual item={item} className="aspect-square w-full" />
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Curved Bottom Deck (#FAF9F5) (z-30) */}
      <div className="relative z-30 -mt-5 sm:-mt-8">
        {/* Curved Arch SVG */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-9 w-full sm:h-14"
        >
          <path
            d="M0,72 Q720,-20 1440,72 L1440,72 L0,72 Z"
            fill="#FAF9F5"
          />
        </svg>

        <div className="bg-[#FAF9F5] px-4 pt-1 pb-7 sm:px-8 sm:pb-8">
          <div className="mx-auto max-w-7xl">
            {/* Desktop 3-Column Layout */}
            <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-6">
              {/* Left: Active flavor uppercase tight description */}
              <div className="col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="max-w-xs"
                  >
                    <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#1E1510]/60 uppercase">
                      {activeItem.name} • {activeItem.badge}
                    </p>
                    <p className="mt-1 text-xs leading-snug font-bold tracking-wide text-[#1E1510] uppercase">
                      {activeItem.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Center: [Prev] [+ ORDER SEKARANG] [Next] */}
              <div className="col-span-4 flex flex-col items-center gap-2">
                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1E1510] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36] active:scale-95"
                    aria-label="Varian sebelumnya"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOrderClick}
                    className={`cursor-pointer rounded-full border-2 border-[#1E1510] px-5 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-colors active:scale-95 ${
                      isJustAdded
                        ? 'bg-[#0D5C36] border-[#0D5C36] text-white'
                        : 'bg-white text-[#1E1510] hover:bg-[#1E1510] hover:text-white'
                    }`}
                  >
                    {isJustAdded ? 'DITAMBAHKAN ✓' : '+ ORDER SEKARANG'}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1E1510] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36] active:scale-95"
                    aria-label="Varian berikutnya"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Minimal Slide Dots */}
                <div className="flex items-center gap-1.5" aria-label="Indikator slide">
                  {showcaseSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat ${slide.name}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-5 bg-[#1E1510]'
                          : 'w-1.5 bg-[#1E1510]/25 hover:bg-[#1E1510]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: 3 Compact Indicators */}
              <div className="col-span-4 flex justify-end">
                <div className="grid w-full max-w-sm grid-cols-3 divide-x divide-[#1E1510]/15 rounded-xl border border-[#1E1510]/15 bg-white">
                  <div className="px-3 py-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                      <Tag className="h-3 w-3 text-[#1E1510]" />
                      <span>Harga</span>
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="font-anton text-base tracking-tight text-[#1E1510]">
                        {formatRupiah(activeItem.price)}
                      </span>
                      {activeItem.originalPrice && (
                        <span className="text-[10px] font-semibold text-[#1E1510]/45 line-through">
                          {formatRupiah(activeItem.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="px-3 py-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                      <Cookie className="h-3 w-3 text-[#1E1510]" />
                      <span>Tekstur</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-[#1E1510] uppercase">
                      Gabin Renyah
                    </p>
                  </div>

                  <div className="px-3 py-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                      <Snowflake className="h-3 w-3 text-[#1E1510]" />
                      <span>Kualitas</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-[#1E1510] uppercase">
                      Fresh Made
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Layout: Buttons on top, Indicators + Uppercase Description centered below */}
            <div className="flex flex-col items-center gap-4 text-center md:hidden">
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1E1510] px-3.5 py-2.5 text-[11px] font-bold tracking-wider text-white uppercase active:scale-95"
                  aria-label="Varian sebelumnya"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={handleOrderClick}
                  className={`cursor-pointer rounded-full border-2 border-[#1E1510] px-4 py-2.5 text-[11px] font-extrabold tracking-wider uppercase transition-colors active:scale-95 ${
                    isJustAdded
                      ? 'bg-[#0D5C36] border-[#0D5C36] text-white'
                      : 'bg-white text-[#1E1510]'
                  }`}
                >
                  {isJustAdded ? 'DITAMBAHKAN ✓' : '+ ORDER SEKARANG'}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1E1510] px-3.5 py-2.5 text-[11px] font-bold tracking-wider text-white uppercase active:scale-95"
                  aria-label="Varian berikutnya"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Compact Mobile Indicator Strip */}
              <div className="grid w-full max-w-sm grid-cols-3 divide-x divide-[#1E1510]/15 rounded-xl border border-[#1E1510]/15 bg-white text-left">
                <div className="px-2.5 py-2">
                  <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                    <Tag className="h-2.5 w-2.5" />
                    Harga
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="font-anton text-sm text-[#1E1510]">
                      {formatRupiah(activeItem.price)}
                    </span>
                    {activeItem.originalPrice && (
                      <span className="text-[9px] text-[#1E1510]/45 line-through">
                        {formatRupiah(activeItem.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="px-2.5 py-2">
                  <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                    <Cookie className="h-2.5 w-2.5" />
                    Tekstur
                  </span>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#1E1510] uppercase">
                    Gabin Renyah
                  </p>
                </div>
                <div className="px-2.5 py-2">
                  <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                    <Snowflake className="h-2.5 w-2.5" />
                    Kualitas
                  </span>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#1E1510] uppercase">
                    Fresh Made
                  </p>
                </div>
              </div>

              {/* Centered Uppercase Description */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-xs"
                >
                  <p className="text-[10px] font-extrabold tracking-[0.15em] text-[#1E1510]/60 uppercase">
                    {activeItem.name}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed font-bold tracking-wide text-[#1E1510] uppercase">
                    {activeItem.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
