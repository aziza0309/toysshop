import { ACCENT_COLORS } from '../data/toys';

const NAV_ITEMS = [
  { id: 'home', label: 'Главная', icon: '🏠' },
  { id: 'catalog', label: 'Каталог', icon: '🧸' },
  { id: 'promo', label: 'Акции', icon: '🔥' },
  { id: 'builder', label: 'Подарок', icon: '🎁' },
  { id: 'favorites', label: 'Избранное', icon: '❤️' },
  { id: 'about', label: 'О нас', icon: '✨' },
];

export default function Header({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  accentId,
  setAccentId,
  cartCount,
  cartBump,
  favCount,
  onOpenCart,
}) {
  return (
    <>
      <div className="top-marquee">
        <div className="marquee-track">
          <span>🔥 СКИДКА 20% ПО ПРОМОКОДУ TOYS20</span>
          <span>🚀 БЕСПЛАТНАЯ ДОСТАВКА ОТ 3500 ₽</span>
          <span>🎁 СОБЕРИ СВОЙ ПОДАРОЧНЫЙ БОКС ВО ВКЛАДКЕ «ПОДАРОК»</span>
          <span>🤖 НОВАЯ КОЛЛЕКЦИЯ РОБОТОВ 2026 УЖЕ В КАТАЛОГЕ</span>
          <span>🔥 СКИДКА 20% ПО ПРОМОКОДУ TOYS20</span>
          <span>🚀 БЕСПЛАТНАЯ ДОСТАВКА ОТ 3500 ₽</span>
          <span>🎁 СОБЕРИ СВОЙ ПОДАРОЧНЫЙ БОКС ВО ВКЛАДКЕ «ПОДАРОК»</span>
          <span>🤖 НОВАЯ КОЛЛЕКЦИЯ РОБОТОВ 2026 УЖЕ В КАТАЛОГЕ</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <button
            className="brand-logo"
            onClick={() => setActiveTab('home')}
            type="button"
          >
            <div className="brand-icon">🧸</div>
            <div className="brand-text">
              <strong>Toys shop</strong>
              <span>Мир ярких игрушек</span>
            </div>
          </button>

          <nav className="nav-tabs" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {item.id === 'favorites' && favCount > 0 && (
                  <span className="badge-count">{favCount}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="header-controls">
            <div className="color-palette" title="Сменить цвет сайта">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  className={`color-dot ${accentId === color.id ? 'active' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setAccentId(color.id)}
                  aria-label={`Цвет ${color.name}`}
                  title={color.name}
                />
              ))}
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <button
              type="button"
              className="icon-btn cart-btn-main"
              onClick={onOpenCart}
            >
              <span>🛒</span>
              <span className={`badge-count ${cartBump ? 'bump' : ''}`}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}   