import { useState } from 'react';

export default function ToyCard({
  toy,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
}) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(toy);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className="toy-card">
      <div className="toy-img-wrap">
        <img src={toy.image} alt={toy.name} loading="lazy" />

        {toy.badge && <span className="toy-badge">{toy.badge}</span>}

        <button
          type="button"
          className="toy-fav-btn"
          onClick={() => onToggleFavorite(toy.id)}
          aria-label="В избранное"
          title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>

        <button
          type="button"
          className="toy-quick-btn"
          onClick={() => onQuickView(toy)}
        >
          👁 Быстрый просмотр
        </button>
      </div>

      <div className="toy-body">
        <div className="toy-meta">
          <span>⭐ {toy.rating} ({toy.reviews})</span>
          <span>Возраст: {toy.age}</span>
        </div>

        <h3 className="toy-title">{toy.name}</h3>
        <p className="toy-desc">{toy.description}</p>

        <div className="toy-footer">
          <div>
            <div className="toy-price">{toy.price.toLocaleString('ru-RU')} ₽</div>
            {toy.oldPrice && (
              <span className="toy-old-price">
                {toy.oldPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>

          <button
            type="button"
            className={`add-cart-btn ${justAdded ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {justAdded ? 'Добавлено ✓' : '🛒 В корзину'}
          </button>
        </div>
      </div>
    </article>
  );
}