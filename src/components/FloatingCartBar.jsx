import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { formatRupiah } from '../data/products';

export default function FloatingCartBar({
  totalCount,
  totalPrice,
  isHidden,
  onOpenCart,
}) {
  return (
    <AnimatePresence>
      {totalCount > 0 && !isHidden && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed inset-x-3 bottom-4 z-40 mx-auto max-w-md md:hidden"
        >
          <div className="flex items-center justify-between gap-3 rounded-full border border-[#FAF9F5]/20 bg-[#1E1510] px-4 py-2.5 text-[#FAF9F5]">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF9F5] text-[#1E1510]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[10px] font-bold tracking-wider text-[#FAF9F5]/75 uppercase">
                  {totalCount} Item
                </p>
                <p className="font-anton text-base tracking-wide text-[#FAF9F5]">
                  {formatRupiah(totalPrice)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#FAF9F5] px-4 py-2 text-[11px] font-extrabold tracking-wider text-[#1E1510] uppercase transition-colors hover:bg-[#0D5C36] hover:text-white active:scale-95"
            >
              <span>LIHAT KERANJANG</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
