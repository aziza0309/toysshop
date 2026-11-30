import { useEffect, useState } from 'react';
import { AD_BANNERS, PROMO_CODES } from '../data/toys';
import ToyCard from '../components/ToyCard';

export default function PromoPage({
  toys,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  onSelectCategory,
}) {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5 * 3600));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const promoToys = toys.filter((toy) => toy.isPromo);

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1800);
  };

  return (
    <div className="container page-enter" style={{ paddingTop: '28px' }}>
      {/* ЖИВОЙ ТАЙМЕР РАСПРОДАЖИ */}
      <section className="countdown-banner">
        <div>
          <span className="section-kicker">🔥 Мега-распродажа Toys shop</span>
          <h1 className="section-title" style={{ marginBottom: '6px' }}>
            Успей забрать игрушки со скидкой до 30%
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Специальные цены действуют до конца обратного отсчёта.
          </p>
        </div>

        <div className="timer-boxes">
          <div className="timer-box">
            <strong>{hours}</strong>
            <span>часов</span>
          </div>
          <div className="timer-box">
            <strong>{minutes}</strong>
            <span>минут</span>
          </div>
          <div className="timer-box">
            <strong>{seconds}</strong>
            <span>секунд</span>
          </div>
        </div>
      </section>

      {/* ПРОМОКОДЫ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Купоны</span>
            <h2 className="section-title">Рабочие промокоды для корзины</h2>
          </div>
        </div>

        <div className="promo-cards">
          {Object.entries(PROMO_CODES).map(([code, info]) => (
            <div key={code} className="promo-coupon">
              <span className="coupon-code">{code}</span>
              <strong>{info.label}</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Введите этот код в выдвижной корзине перед оформлением заказа.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleCopy(code)}
              >
                {copiedCode === code ? '✓ Скопировано!' : '📋 Скопировать код'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* РЕКЛАМНАЯ ВИТРИНА */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Реклама брендов</span>
            <h2 className="section-title">Спецпроекты месяца</h2>
          </div>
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

      {/* ТОВАРЫ ПО АКЦИИ */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="section-kicker">Выгода</span>
            <h2 className="section-title">Игрушки со скидкой ({promoToys.length})</h2>
          </div>
        </div>

        <div className="toys-grid">
          {promoToys.map((toy) => (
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
    </div>
  );
}