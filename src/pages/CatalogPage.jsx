import { AGE_GROUPS, CATEGORIES } from '../data/toys';
import ToyCard from '../components/ToyCard';

export default function CatalogPage({
  toys,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedAge,
  setSelectedAge,
  sortBy,
  setSortBy,
}) {
  const filteredToys = toys
    .filter((toy) => {
      const matchesCat =
        selectedCategory === 'all' || toy.category === selectedCategory;
      const matchesAge = selectedAge === 'all' || toy.age === selectedAge;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        toy.name.toLowerCase().includes(q) ||
        toy.description.toLowerCase().includes(q);
      return matchesCat && matchesAge && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.isBestseller) - Number(a.isBestseller);
    });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedAge('all');
    setSortBy('popular');
  };

  return (
    <div className="container page-enter" style={{ paddingTop: '28px' }}>
      <div className="section-head">
        <div>
          <span className="section-kicker">Каталог Toys shop</span>
          <h1 className="section-title">Все игрушки ({filteredToys.length})</h1>
        </div>
        {(searchQuery || selectedCategory !== 'all' || selectedAge !== 'all') && (
          <button type="button" className="btn btn-ghost" onClick={resetFilters}>
            ✕ Сбросить фильтры
          </button>
        )}
      </div>

      <div className="filters-panel">
        <div className="filters-top">
          <input
            type="text"
            className="input-field"
            placeholder="🔍 Поиск по названию или описанию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            className="select-field"
            value={selectedAge}
            onChange={(e) => setSelectedAge(e.target.value)}
          >
            {AGE_GROUPS.map((group) => (
              <option key={group.id} value={group.id}>
                Возраст: {group.label}
              </option>
            ))}
          </select>

          <select
            className="select-field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="popular">Сначала популярные</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>

        <div className="chip-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredToys.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ fontSize: '3.2rem', marginBottom: '12px' }}>🔎</div>
          <h3 style={{ marginBottom: '8px' }}>Игрушки не найдены</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '18px' }}>
            Попробуйте изменить запрос или сбросить выбранные фильтры.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Показать все игрушки
          </button>
        </div>
      ) : (
        <div className="toys-grid">
          {filteredToys.map((toy) => (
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
      )}
    </div>
  );
}