import { useEffect } from 'react';
import { Check, Plus, Snowflake, Sparkles, X } from 'lucide-react';
import { formatRupiah } from '../data/products';
import GabinShowcaseVisual from './GabinShowcaseVisual';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1510]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#1E1510]/20 bg-[#FAF9F5] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1E1510]/20 bg-white text-[#1E1510] transition-colors hover:bg-[#1E1510] hover:text-white"
          aria-label="Tutup detail produk"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Summary */}
        <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
          <div
            className="flex aspect-square items-center justify-center rounded-2xl border border-[#1E1510]/10 p-4 sm:col-span-5"
            style={{ backgroundColor: product.heroBg || '#9B5B2B' }}
          >
            <GabinShowcaseVisual item={product} className="h-full w-full" />
          </div>

          <div className="sm:col-span-7 sm:pr-6">
            <span className="inline-block rounded-full bg-[#1E1510] px-3 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase">
              {product.badge}
            </span>
            <h3
              id="detail-modal-title"
              className="font-anton mt-2.5 text-3xl leading-none tracking-tight text-[#1E1510] uppercase"
            >
              {product.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed font-medium text-[#1E1510]/75 sm:text-sm">
              {product.description}
            </p>
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-anton text-2xl text-[#1E1510]">
                {formatRupiah(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs font-semibold text-[#1E1510]/45 line-through">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
              {product.weight && (
                <span className="text-[11px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                  • {product.weight}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mt-5 rounded-2xl border border-[#1E1510]/15 bg-white p-4">
          <h4 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#1E1510] uppercase">
            <Sparkles className="h-4 w-4" />
            <span>Bahan &amp; Komposisi Utama</span>
          </h4>
          <ul className="mt-2.5 space-y-2">
            {product.ingredients.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed font-medium text-[#1E1510]/80 sm:text-sm"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C36]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Temperature Durability */}
        <div className="mt-3.5 rounded-2xl border border-[#1E1510]/15 bg-white p-4">
          <h4 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#1E1510] uppercase">
            <Snowflake className="h-4 w-4" />
            <span>Ketahanan Suhu &amp; Penyimpanan</span>
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#1E1510]/75 sm:text-sm">
            {product.temperatureInfo}
          </p>
          {product.servingTip && (
            <p className="mt-2.5 rounded-xl border border-[#1E1510]/10 bg-[#FAF9F5] px-3 py-2 text-xs leading-relaxed font-semibold text-[#1E1510]">
              Tips nikmati: {product.servingTip}
            </p>
          )}
        </div>

        {/* CTA */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1510] px-5 py-3 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36] active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah ke Keranjang ({formatRupiah(product.price)})</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#1E1510]/20 bg-white px-5 py-3 text-xs font-bold tracking-wider text-[#1E1510] uppercase transition-colors hover:border-[#1E1510]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
