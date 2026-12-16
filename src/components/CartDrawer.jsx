import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG, formatRupiah } from '../data/products';
import GabinShowcaseVisual from './GabinShowcaseVisual';

const deliveryOptions = ['COD Area Kampus', 'Kirim Kost'];

const notesPlaceholders = {
  'COD Area Kampus': 'Contoh: Gedung Kuliah B jam 13.00',
  'Kirim Kost': 'Contoh: Kost Putra Jl. ... no 12 / minta ekstra es',
};

function CartThumb({ item }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#FAF9F5] p-1.5">
        <GabinShowcaseVisual item={item} className="h-full w-full" />
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.name}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState(deliveryOptions[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const trimmedName = customerName.trim();
  const isNameValid = trimmedName.length > 0;
  const showNameError = nameTouched && !isNameValid;

  const buildOrderMessage = () => {
    const itemLines = items
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} — ${formatRupiah(
            item.price * item.quantity
          )}`
      )
      .join('\n');

    const lines = [
      'Halo Gabinest! Saya mau pesan Gabin Ice Cream:',
      '',
      itemLines,
      '',
      `*Total Pembayaran: ${formatRupiah(totalPrice)}*`,
      `Nama Pemesan: ${trimmedName}`,
      `Metode Ambil: ${deliveryMethod}`,
    ];

    if (notes.trim()) {
      lines.push(`Lokasi & Catatan: ${notes.trim()}`);
    }

    lines.push('', 'Mohon konfirmasi pesanan saya ya. Terima kasih!');
    return lines.join('\n');
  };

  const handleWhatsAppCheckout = () => {
    setNameTouched(true);
    if (!isNameValid) return;

    const message = buildOrderMessage();
    const url = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E1510]/55 backdrop-blur-xs md:items-stretch md:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja Gabinest"
      onClick={onClose}
    >
      <div
        className="animate-cart-sheet flex max-h-[90vh] w-full flex-col rounded-t-3xl border-t border-[#1E1510]/15 bg-[#FAF9F5] md:h-full md:max-h-none md:max-w-md md:rounded-none md:border-t-0 md:border-l"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom-Sheet Drag Handle */}
        <div className="bg-white pt-2.5 md:hidden">
          <div className="mx-auto h-1 w-10 rounded-full bg-[#1E1510]/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E1510]/15 bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E1510] text-white">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-anton text-xl leading-none tracking-tight text-[#1E1510] uppercase">
                Keranjang Pesanan
              </h2>
              <p className="mt-1 text-[11px] font-bold tracking-wider text-[#1E1510]/60 uppercase">
                {totalItems > 0 ? `${totalItems} item dipilih` : 'Belum ada item'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1E1510]/20 bg-[#FAF9F5] text-[#1E1510] transition-colors hover:bg-[#1E1510] hover:text-white"
            aria-label="Tutup keranjang"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#1E1510]/20 bg-white text-[#1E1510]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-anton mt-4 text-2xl tracking-tight text-[#1E1510] uppercase">
                Keranjang Masih Kosong
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed font-medium text-[#1E1510]/70">
                Pilih Gabin Ice Cream Coklat, Cookies &amp; Cream, Strawberry, atau Paket
                Trio Gabinest untuk lanjut ke WhatsApp.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-5 inline-flex items-center rounded-full bg-[#1E1510] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36]"
              >
                Lihat Katalog
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Item List */}
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 rounded-2xl border border-[#1E1510]/15 bg-white p-3"
                  >
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-[#1E1510]/10">
                      <CartThumb item={item} />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-anton truncate text-base tracking-tight text-[#1E1510] uppercase">
                            {item.name}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#1E1510]/55">
                            {formatRupiah(item.price)} / pcs
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="cursor-pointer p-1 text-[#1E1510]/45 transition-colors hover:text-[#DF725F]"
                          aria-label={`Hapus ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-anton text-base text-[#1E1510]">
                          {formatRupiah(item.price * item.quantity)}
                        </span>

                        <div className="inline-flex items-center gap-1 rounded-full border border-[#1E1510]/20 bg-[#FAF9F5] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#1E1510] transition-colors hover:bg-[#1E1510] hover:text-white"
                            aria-label={`Kurangi ${item.name}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-anton min-w-6 text-center text-sm text-[#1E1510]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#1E1510] text-white transition-colors hover:bg-[#0D5C36]"
                            aria-label={`Tambah ${item.name}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Details Form */}
              <div className="space-y-3 rounded-2xl border border-[#1E1510]/15 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-extrabold tracking-wider text-[#1E1510] uppercase">
                    Data Pemesanan
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="cursor-pointer text-[11px] font-bold tracking-wider text-[#1E1510]/55 uppercase hover:text-[#DF725F]"
                  >
                    Kosongkan
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block text-[11px] font-bold tracking-wider text-[#1E1510]/70 uppercase"
                  >
                    Nama Pemesan <span className="text-[#C83E2B]">*</span>
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    onBlur={() => setNameTouched(true)}
                    placeholder="Contoh: Nadia - Fak. Ekonomi"
                    aria-invalid={showNameError}
                    className={`mt-1 w-full rounded-xl border bg-[#FAF9F5] px-3 py-2 text-sm text-[#1E1510] placeholder-[#1E1510]/40 focus:outline-none ${
                      showNameError
                        ? 'border-[#C83E2B] focus:border-[#C83E2B]'
                        : 'border-[#1E1510]/15 focus:border-[#1E1510]'
                    }`}
                  />
                  {showNameError ? (
                    <p className="mt-1 text-[11px] font-semibold text-[#C83E2B]">
                      Nama pemesan wajib diisi sebelum pesan via WhatsApp.
                    </p>
                  ) : !isNameValid ? (
                    <p className="mt-1 text-[11px] font-medium text-[#1E1510]/55">
                      Wajib diisi agar tombol checkout WhatsApp aktif.
                    </p>
                  ) : null}
                </div>

                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-[#1E1510]/70 uppercase">
                    Metode Ambil
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {deliveryOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDeliveryMethod(option)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold tracking-wide uppercase transition-colors ${
                          deliveryMethod === option
                            ? 'bg-[#1E1510] text-white'
                            : 'border border-[#1E1510]/20 bg-[#FAF9F5] text-[#1E1510]/75 hover:border-[#1E1510]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-[11px] font-bold tracking-wider text-[#1E1510]/70 uppercase"
                  >
                    Lokasi &amp; Catatan (opsional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={notesPlaceholders[deliveryMethod]}
                    className="mt-1 w-full rounded-xl border border-[#1E1510]/15 bg-[#FAF9F5] px-3 py-2 text-sm text-[#1E1510] placeholder-[#1E1510]/40 focus:border-[#1E1510] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#1E1510]/15 bg-white p-5">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-xs font-bold tracking-wider text-[#1E1510]/65 uppercase">
                Total Pembayaran
              </span>
              <span className="font-anton text-3xl text-[#1E1510]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppCheckout}
              disabled={!isNameValid}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1510] px-5 py-3.5 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-[#1E1510]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>PESAN VIA WHATSAPP</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
