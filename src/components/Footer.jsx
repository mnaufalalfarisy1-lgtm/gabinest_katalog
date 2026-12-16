import { Camera, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, storeConfig } from '../data/products';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Halo Gabinest! Saya mau tanya-tanya soal menu Gabin Ice Cream.'
  );

  return (
    <footer className="bg-[#1E1510] text-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
        {/* Top Metadata + Action Links */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#FAF9F5]/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-sm">
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#FAF9F5]/60 uppercase">
              {storeConfig.brandSubtitle} • {storeConfig.poSchedule}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#FAF9F5]/85">
              {storeConfig.tagline}. Dessert homemade renyah &amp; lumer dingin untuk
              teman nugas, sharing, dan stok kulkas harian.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF9F5]/25 px-4 py-2.5 text-xs font-bold tracking-wider text-[#FAF9F5] uppercase transition-colors hover:border-[#FAF9F5] hover:bg-[#FAF9F5] hover:text-[#1E1510]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{storeConfig.instagramUsername}</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF9F5] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#1E1510] uppercase transition-colors hover:bg-[#0D5C36] hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp (+{storeConfig.whatsappNumber})</span>
            </a>
          </div>
        </div>

        {/* Giant Editorial Wordmark */}
        <div className="py-8 sm:py-10">
          <a
            href="#top"
            className="font-anton block text-center text-[20vw] leading-[0.86] tracking-tight text-[#FAF9F5] uppercase select-none sm:text-[15vw] lg:text-[11.5rem]"
          >
            GABINEST
          </a>
        </div>

        {/* Bottom Copyright + Anchor Links */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#FAF9F5]/15 pt-6 text-[11px] font-semibold tracking-wider text-[#FAF9F5]/65 uppercase sm:flex-row">
          <p>
            © {CURRENT_YEAR} {storeConfig.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#menu" className="hover:text-[#FAF9F5]">
              Menu
            </a>
            <a href="#paket-hemat" className="hover:text-[#FAF9F5]">
              Paket Hemat
            </a>
            <a href="#cara-pesan" className="hover:text-[#FAF9F5]">
              Cara Pesan
            </a>
            <a href="#faq" className="hover:text-[#FAF9F5]">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
