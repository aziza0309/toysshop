import { AD_BANNERS, AGE_GROUPS, CATEGORIES } from '../data/toys';
import ToyCard from '../components/ToyCard';

export default function HomePage({
  toys,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  onSelectCategory,
  onSelectAge,
  setActiveTab,
}) {
  const bestsellers = toys.filter((toy) => toy.isBestseller).slice(0, 8);

  return (
    <div className="container page-enter">
      {/* ЯРУС 1: HERO-ВИТРИНА */}
      <section className="hero-section">
        <div>
          <span className="section-kicker">✨ Новая коллекция Toys shop 2026</span>
          <h1 className="hero-title">
            Игрушки, в которые <span>влюбляются</span> с первого взгляда
          </h1>
          <p className="hero-desc">
            Конструкторы, плюшевые друзья, умные роботы и настольные игры для
            детей и подростков. Собирай подарочные боксы и лови скидки до 30%.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setActiveTab('catalog')}
            >
              🧸 Открыть каталог
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setActiveTab('builder')}
            >
              🎁 Собрать подарок
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-card">
              <strong>1 200+</strong>
              <span>Игрушек в наличии</span>
            </div>
            <div className="hero-stat-card">
              <strong>2 часа</strong>
              <span>Экспресс-доставка</span>
            </div>
            <div className="hero-stat-card">
              <strong>4.9 ★</strong>
              <span>Средний рейтинг</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            className="hero-main-img"
            src="https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=1000&q=80"
            alt="Витрина Toys shop"
          />
          <div className="hero-floating-card">
            <strong>🔥 Промокод TOYS20</strong>
            <span>−20% на весь заказ сегодня</span>
          </div>
        </div>
      </section>

      {/* ЯРУС 2: БЫСТРЫЕ КАТЕГОРИИ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Навигация</span>
            <h2 className="section-title">Выбирай по категориям</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setActiveTab('catalog')}
          >
            Все товары →
          </button>
        </div>

        <div className="category-grid">
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-tile"
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-emoji">{cat.icon}</div>
              <strong>{cat.name}</strong>
            </button>
          ))}
        </div>
      </section>

      {/* ЯРУС 3: РЕКЛАМНЫЕ БАННЕРЫ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Реклама и премьеры</span>
            <h2 className="section-title">Горячие предложения партнёров</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setActiveTab('promo')}
          >
            Все акции →
          </button>
        </div>

        <div className="ad-grid">
          {AD_BANNERS.map((ad) => (
            <div
              key={ad.id}
              className="ad-card"
              style={{ background: ad.gradient }}
            >
              <div>
                <span className="ad-tag">{ad.tag}</span>
                <h3>{ad.title}</h3>
                <p>{ad.subtitle}</p>
                <button
                  type="button"
                  className="ad-cta"
                  onClick={() => onSelectCategory(ad.targetCategory)}
                >
                  {ad.cta} →
                </button>
              </div>
              <img className="ad-img" src={ad.image} alt={ad.title} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ЯРУС 4: ХИТЫ ПРОДАЖ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Топ выбора</span>
            <h2 className="section-title">Хиты продаж Toys shop</h2>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setActiveTab('catalog')}
          >
            Смотреть все {toys.length} игрушек
          </button>
        </div>

        <div className="toys-grid">
          {bestsellers.map((toy) => (
            <ToyCard
              key={toy.id}
              toy={toy}
              isFavorite={favorites.includes(toy.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* ЯРУС 5: ПОДБОР ПО ВОЗРАСТУ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Умный подбор</span>
            <h2 className="section-title">Игрушки по возрасту</h2>
          </div>
        </div>

        <div className="category-grid">
          {AGE_GROUPS.filter((g) => g.id !== 'all').map((group) => (
            <button
              key={group.id}
              type="button"
              className="category-tile"
              onClick={() => onSelectAge(group.id)}
            >
              <div className="category-emoji">🎂</div>
              <strong>{group.label}</strong>
            </button>
          ))}
        </div>
      </section>

      {/* ЯРУС 6: ПРОМО-БЛОК КОНСТРУКТОРА ПОДАРКОВ */}
      <section className="section-block">
        <div className="countdown-banner">
          <div>
            <span className="section-kicker">Уникальная фишка</span>
            <h2 className="section-title" style={{ marginBottom: '6px' }}>
              Собери свой подарочный бокс за 1 минуту 🎁
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '560px' }}>
              Выбери красивую коробку, добавь любимые игрушки, подпиши открытку —
              и мы доставим готовый сюрприз в праздничной упаковке.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveTab('builder')}
          >
            Перейти в конструктор →
          </button>
        </div>
      </section>
    </div>
  );
}