import { useState } from 'react';
import {
  ChevronDown,
  MessageCircle,
  ShoppingBag,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { faqs, orderSteps, uspFeatures } from '../data/products';

const iconMap = {
  Snowflake,
  Sparkles,
  ShoppingBag,
  MessageCircle,
};

export default function EditorialInfoSection() {
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id ?? null);

  return (
    <div className="bg-[#FAF9F5]">
      {/* Cara Pesan (3 Langkah) — Clean Editorial Hairline Grid */}
      <section id="cara-pesan" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-3 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#1E1510]/60 uppercase">
                Alur Pemesanan
              </span>
              <h2 className="font-anton mt-1.5 text-4xl leading-none tracking-tight text-[#1E1510] uppercase sm:text-5xl">
                Cara Pesan 3 Langkah
              </h2>
            </div>
            <p className="max-w-xs text-xs font-bold tracking-wide text-[#1E1510]/70 uppercase">
              Tanpa perlu login atau aplikasi tambahan — langsung kirim ke WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#1E1510]/15 border-y border-[#1E1510]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {orderSteps.map((step) => {
              const Icon = iconMap[step.iconName] || ShoppingBag;
              return (
                <div key={step.step} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                  <div className="flex items-center justify-between">
                    <span className="font-anton text-4xl leading-none text-[#1E1510]/20">
                      {step.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#1E1510]" />
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold tracking-wide text-[#1E1510] uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-[#1E1510]/75 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Keunggulan + FAQ Mini (Editorial Split) */}
      <section id="faq" className="py-12 pb-20 sm:py-16 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Keunggulan Produk */}
          <div className="lg:col-span-5">
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#1E1510]/60 uppercase">
              Kenapa Gabinest
            </span>
            <h2 className="font-anton mt-1.5 text-4xl leading-none tracking-tight text-[#1E1510] uppercase sm:text-5xl">
              Tanya Jawab &amp; Kualitas
            </h2>

            <div className="mt-6 space-y-4 border-t border-[#1E1510]/15 pt-5">
              {uspFeatures.map((item) => {
                const Icon = iconMap[item.iconName] || Sparkles;
                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#1E1510]" />
                    <div>
                      <h3 className="text-xs font-extrabold tracking-wide text-[#1E1510] uppercase">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#1E1510]/70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3-Question Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1E1510]/15 border-y border-[#1E1510]/15">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm font-extrabold tracking-wide text-[#1E1510] uppercase sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#1E1510] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed font-medium text-[#1E1510]/75">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
