import { useEffect, useState } from 'react';
import './App.css';
import { ACCENT_COLORS, TOYS_DATA } from './data/toys';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import PromoPage from './pages/PromoPage';
import GiftBuilderPage from './pages/GiftBuilderPage';
import FavoritesPage from './pages/FavoritesPage';
import AboutPage from './pages/AboutPage';
import './toys.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const [theme, setTheme] = useState(
    () => localStorage.getItem('toys-theme') || 'light'
  );
  const [accentId, setAccentId] = useState(
    () => localStorage.getItem('toys-accent') || 'coral'
  );

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('toys-cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('toys-favs');
    return saved ? JSON.parse(saved) : [1, 2];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewToy, setQuickViewToy] = useState(null);
  const [cartBump, setCartBump] = useState(false);
  const [toast, setToast] = useState(null);

  // Фильтры каталога
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('toys-theme', theme);
  }, [theme]);

  useEffect(() => {
    const chosen = ACCENT_COLORS.find((c) => c.id === accentId) || ACCENT_COLORS[0];
    document.documentElement.style.setProperty('--accent', chosen.value);
    document.documentElement.style.setProperty('--accent-soft', chosen.soft);
    document.documentElement.style.setProperty(
      '--accent-glow',
      `0 10px 28px ${chosen.soft.replace('0.16', '0.42')}`
    );
    localStorage.setItem('toys-accent', accentId);
  }, [accentId]);

  useEffect(() => {
    localStorage.setItem('toys-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('toys-favs', JSON.stringify(favorites));
  }, [favorites]);

  const handleAddToCart = (toy) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === toy.id);
      if (existing) {
        return prev.map((item) =>
          item.id === toy.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...toy, qty: 1 }];
    });

    // Анимация счётчика корзины
    setCartBump(false);
    setTimeout(() => setCartBump(true), 10);
    setTimeout(() => setCartBump(false), 500);

    // Всплывающее уведомление с фото игрушки
    setToast({ name: toy.name, image: toy.image, price: toy.price });
    setTimeout(() => setToast(null), 2400);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAge = (ageId) => {
    setSelectedAge(ageId);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-shell">
      <Preloader />

      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        accentId={accentId}
        setAccentId={setAccentId}
        cartCount={cartCount}
        cartBump={cartBump}
        favCount={favorites.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="main-content">
        {activeTab === 'home' && (
          <HomePage
            toys={TOYS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewToy}
            onSelectCategory={handleSelectCategory}
            onSelectAge={handleSelectAge}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogPage
            toys={TOYS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewToy}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedAge={selectedAge}
            setSelectedAge={setSelectedAge}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        )}

        {activeTab === 'promo' && (
          <PromoPage
            toys={TOYS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewToy}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {activeTab === 'builder' && (
          <GiftBuilderPage toys={TOYS_DATA} onAddToCart={handleAddToCart} />
        )}

        {activeTab === 'favorites' && (
          <FavoritesPage
            toys={TOYS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewToy}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'about' && <AboutPage />}
      </main>

      <Footer
        setActiveTab={setActiveTab}
        onSelectCategory={handleSelectCategory}
      />

      <QuickViewModal
        toy={quickViewToy}
        isFavorite={quickViewToy ? favorites.includes(quickViewToy.id) : false}
        onClose={() => setQuickViewToy(null)}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />

      {toast && (
        <div className="toast-box">
          <img src={toast.image} alt={toast.name} />
          <div>
            <strong style={{ display: 'block', fontSize: '0.88rem' }}>
              Добавлено в корзину! 🛒
            </strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {toast.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
