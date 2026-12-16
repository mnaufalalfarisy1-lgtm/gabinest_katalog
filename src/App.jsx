import { useEffect, useState } from 'react';
import './App.css';
import HeroShowcase from './components/HeroShowcase';
import QuickCatalogSection from './components/QuickCatalogSection';
import EditorialInfoSection from './components/EditorialInfoSection';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import FloatingCartBar from './components/FloatingCartBar';

const CART_STORAGE_KEY = 'gabinest-cart-v1';

function readInitialCart() {
  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [cartItems, setCartItems] = useState(readInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [cartItems]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleAddToCart = (itemToAdd) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === itemToAdd.id);
      if (existing) {
        return prev.map((item) =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemToAdd.id,
          name: itemToAdd.name,
          shortName: itemToAdd.shortName || itemToAdd.name,
          price: itemToAdd.price,
          image: itemToAdd.image,
          accent: itemToAdd.accent,
          pastelBg: itemToAdd.pastelBg,
          heroBg: itemToAdd.heroBg,
          toppingType: itemToAdd.toppingType,
          cutoutImage: itemToAdd.cutoutImage,
          quantity: 1,
        },
      ];
    });
  };

  const handleOrderFromHero = (activeItem) => {
    handleAddToCart(activeItem);
  };

  const handleUpdateQuantity = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1E1510]">
      <main>
        <HeroShowcase
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOrderActiveItem={handleOrderFromHero}
        />

        <QuickCatalogSection
          cartItems={cartItems}
          totalCartCount={totalCartCount}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenDetail={(product) => setSelectedProduct(product)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <EditorialInfoSection />
      </main>

      <Footer />

      <FloatingCartBar
        totalCount={totalCartCount}
        totalPrice={totalCartPrice}
        isHidden={isCartOpen || Boolean(selectedProduct)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
