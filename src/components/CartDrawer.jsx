import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatRupiah } from '../data/products';
import GabinShowcaseVisual from './GabinShowcaseVisual';

const deliveryOptions = ['COD Area Kampus', 'Kurir Instan', 'Ambil di Lokasi'];

function CartThumb({ item }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div
        className="flex h-full w-full items-center justify-center p-1.5"
        style={{ backgroundColor: item.pastelBg || '#FAF9F5' }}
      >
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

  const buildOrderMessage = () => {
    const itemLines = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} x${item.quantity} (${formatRupiah(
            item.price * item.quantity
          )})`
      )
      .join('\n');

    const lines = [
      'Halo Gabinest! Saya mau pesan:',
      '',
      itemLines,
      '',
      `Total: *${formatRupiah(totalPrice)}*`,
      `Metode: ${deliveryMethod}`,
    ];

    if (customerName.trim()) {
      lines.push(`Nama: ${customerName.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Catatan: ${notes.trim()}`);
    }

    lines.push('', 'Mohon info ketersediaan & konfirmasi pembayarannya ya. Terima kasih!');
    return lines.join('\n');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1510]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja Gabinest"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#1E1510]/15 bg-[#FAF9F5]"
        onClick={(e) => e.stopPropagation()}
      >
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
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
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
                        <h3 className="font-anton truncate text-base tracking-tight text-[#1E1510] uppercase">
                          {item.name}
                        </h3>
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
                    Info Pemesanan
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
                    className="block text-[11px] font-bold tracking-wider text-[#1E1510]/65 uppercase"
                  >
                    Nama Pemesan (opsional)
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Nadia - Fak. Ekonomi"
                    className="mt-1 w-full rounded-xl border border-[#1E1510]/15 bg-[#FAF9F5] px-3 py-2 text-sm text-[#1E1510] placeholder-[#1E1510]/40 focus:border-[#1E1510] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-[#1E1510]/65 uppercase">
                    Metode Pengiriman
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
                    className="block text-[11px] font-bold tracking-wider text-[#1E1510]/65 uppercase"
                  >
                    Catatan (opsional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: COD jam 1 siang di gerbang depan"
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
                Total Estimasi
              </span>
              <span className="font-anton text-3xl text-[#1E1510]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(buildOrderMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1510] px-5 py-3.5 text-xs font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-[#0D5C36]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
