import ToyCard from '../components/ToyCard';

export default function FavoritesPage({
  toys,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  setActiveTab,
}) {
  const favoriteToys = toys.filter((toy) => favorites.includes(toy.id));

  return (
    <div className="container page-enter" style={{ paddingTop: '28px' }}>
      <div className="section-head">
        <div>
          <span className="section-kicker">Любимые товары</span>
          <h1 className="section-title">Избранное ({favoriteToys.length})</h1>
        </div>
      </div>

      {favoriteToys.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '64px 20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🤍</div>
          <h2 style={{ marginBottom: '8px' }}>В избранном пока пусто</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
            Нажмите на сердечко на любой карточке, чтобы сохранить игрушку на потом.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveTab('catalog')}
          >
            Перейти в каталог 🧸
          </button>
        </div>
      ) : (
        <div className="toys-grid">
          {favoriteToys.map((toy) => (
            <ToyCard
              key={toy.id}
              toy={toy}
              isFavorite
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </div>
  );
}