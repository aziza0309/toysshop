export default function QuickViewModal({
  toy,
  isFavorite,
  onClose,
  onAddToCart,
  onToggleFavorite,
}) {
  if (!toy) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="quick-modal" onClick={(e) => e.stopPropagation()}>
        <img src={toy.image} alt={toy.name} />

        <div className="quick-modal-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="section-kicker" style={{ marginBottom: 0 }}>
              {toy.badge || 'Хит Toys shop'}
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              aria-label="Закрыть"
            >
              ✕
            </button>
          </div>

          <h2 style={{ fontSize: '1.5rem', lineHeight: 1.2 }}>{toy.name}</h2>

          <div className="toy-meta">
            <span>⭐ {toy.rating} • {toy.reviews} отзывов</span>
            <span>Возраст: {toy.age}</span>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {toy.description}
          </p>

          <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#10b981' }}>
            ✓ В наличии: {toy.stock} шт. • Быстрая доставка сегодня
          </p>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginTop: '6px' }}>
            <strong style={{ fontSize: '1.7rem', color: 'var(--accent)' }}>
              {toy.price.toLocaleString('ru-RU')} ₽
            </strong>
            {toy.oldPrice && (
              <span className="toy-old-price" style={{ fontSize: '1rem' }}>
                {toy.oldPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                onAddToCart(toy);
                onClose();
              }}
            >
              🛒 Добавить в корзину
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onToggleFavorite(toy.id)}
            >
              {isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}