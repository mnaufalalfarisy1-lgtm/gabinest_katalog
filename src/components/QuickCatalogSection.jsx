import { useState } from 'react';
import { Info, Minus, Plus, ShoppingBag } from 'lucide-react';
import { formatRupiah, showcaseSlides, storeConfig } from '../data/products';
import GabinShowcaseVisual from './GabinShowcaseVisual';

function CatalogThumbnail({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item.image || imgFailed) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-xl border border-[#1E1510]/10 bg-[#FAF9F5] p-4">
        <GabinShowcaseVisual item={item} className="h-full w-full" />
      </div>
    );
  }

  return (
    <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#1E1510]/10 bg-[#FAF9F5]">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

export default function QuickCatalogSection({
  cartItems,
  totalCartCount = 0,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
  onOpenCart,
}) {
  const getQuantity = (id) =>
    cartItems.find((item) => item.id === id)?.quantity ?? 0;

  return (
    <section
      id="menu"
      className="border-t border-[#1E1510]/15 bg-[#FAF9F5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1E1510]/15 pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#1E1510]/60 uppercase">
              Quick Order Catalog
            </span>
            <h2 className="font-anton mt-1.5 text-4xl leading-none tracking-tight text-[#1E1510] uppercase sm:text-5xl">
              Pilih &amp; Mix Varianmu
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wider text-[#1E1510]/75 uppercase">
            <span className="rounded-full border border-[#1E1510]/20 px-3 py-1">
              {storeConfig.poSchedule}
            </span>
            <span className="rounded-full bg-[#1E1510] px-3 py-1 text-white">
              {storeConfig.serviceArea}
            </span>
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1510] bg-white px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-[#1E1510] uppercase transition-colors hover:bg-[#1E1510] hover:text-white md:inline-flex"
              >
                <ShoppingBag className="h-3 w-3" />
                <span>LIHAT KERANJANG ({totalCartCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Minimalist 4-Item Grid (3 Flavors + Trio Gabinest) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {showcaseSlides.map((item) => {
            const qty = getQuantity(item.id);
            const isBundle = item.id === 'trio-gabinest';

            return (
              <article
                key={item.id}
                id={isBundle ? 'paket-hemat' : undefined}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-4 transition-colors duration-200 ${
                  qty > 0
                    ? 'border-[#1E1510]'
                    : 'border-[#1E1510]/15 hover:border-[#1E1510]/45'
                }`}
              >
                <div>
                  {/* Top Badge + Detail Trigger */}
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase"
                      style={{
                        backgroundColor: isBundle ? '#0D5C36' : item.heroBg,
                      }}
                    >
                      {item.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenDetail(item)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold tracking-wider text-[#1E1510]/65 uppercase transition-colors hover:text-[#1E1510]"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Detail</span>
                    </button>
                  </div>

                  {/* 1:1 Image */}
                  <CatalogThumbnail item={item} />

                  {/* Title & Copy */}
                  <h3 className="font-anton mt-4 text-2xl leading-tight tracking-tight text-[#1E1510] uppercase">
                    {item.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed font-medium text-[#1E1510]/70">
                    {item.description}
                  </p>
                </div>

                {/* Price + Add / Synced Stepper (- qty +) */}
                <div className="mt-4 border-t border-[#1E1510]/10 pt-3.5">
                  <div className="mb-3 flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-anton text-xl text-[#1E1510]">
                        {formatRupiah(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs font-semibold text-[#1E1510]/45 line-through">
                          {formatRupiah(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-[#1E1510]/55 uppercase">
                      {item.weight}
                    </span>
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1E1510] px-4 text-[11px] font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36] active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah ke Keranjang</span>
                    </button>
                  ) : (
                    <div className="flex h-10 w-full items-center justify-between rounded-full border border-[#1E1510] bg-[#FAF9F5] p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, qty - 1)}
                        aria-label={`Kurangi ${item.name}`}
                        className="inline-flex h-8 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1E1510] transition-colors hover:bg-[#1E1510] hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="font-anton min-w-8 text-center text-base text-[#1E1510]">
                        {qty}
                      </span>

                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, qty + 1)}
                        aria-label={`Tambah ${item.name}`}
                        className="inline-flex h-8 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1E1510] text-white transition-colors hover:bg-[#0D5C36]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
