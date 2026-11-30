import { useState } from 'react';
import { GIFT_BOXES } from '../data/toys';

export default function GiftBuilderPage({ toys, onAddToCart }) {
  const [selectedBox, setSelectedBox] = useState(GIFT_BOXES[0]);
  const [selectedIds, setSelectedIds] = useState([toys[0].id, toys[1].id]);
  const [cardText, setCardText] = useState('С наилучшими пожеланиями! ✨');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const toggleToy = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const chosenToys = toys.filter((toy) => selectedIds.includes(toy.id));
  const toysSum = chosenToys.reduce((sum, toy) => sum + toy.price, 0);
  const totalPrice = selectedBox.price + toysSum;

  const handleAddGiftBox = () => {
    if (chosenToys.length === 0) return;

    const customGiftItem = {
      id: `gift-${Date.now()}`,
      name: `${selectedBox.emoji} ${selectedBox.name} (${chosenToys.length} игр.)`,
      price: totalPrice,
      image: chosenToys[0].image,
    };

    onAddToCart(customGiftItem);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1800);
  };

  return (
    <div className="container page-enter" style={{ paddingTop: '28px' }}>
      <div className="section-head">
        <div>
          <span className="section-kicker">Уникальный раздел</span>
          <h1 className="section-title">Конструктор подарочного бокса 🎁</h1>
        </div>
      </div>

      <div className="builder-layout">
        <div>
          <h3 style={{ marginBottom: '12px' }}>1. Выберите стиль коробки</h3>
          <div className="box-grid">
            {GIFT_BOXES.map((box) => (
              <button
                key={box.id}
                type="button"
                className={`box-option ${selectedBox.id === box.id ? 'active' : ''}`}
                onClick={() => setSelectedBox(box)}
              >
                <div style={{ fontSize: '2.1rem', marginBottom: '6px' }}>{box.emoji}</div>
                <strong style={{ display: 'block', fontSize: '0.94rem' }}>{box.name}</strong>
                <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.86rem' }}>
                  +{box.price} ₽
                </span>
              </button>
            ))}
          </div>

          <h3 style={{ marginBottom: '12px' }}>
            2. Выберите игрушки в коробку (до 4 шт., выбрано: {selectedIds.length}/4)
          </h3>
          <div className="toys-grid" style={{ marginBottom: '26px' }}>
            {toys.slice(0, 8).map((toy) => {
              const isPicked = selectedIds.includes(toy.id);
              return (
                <div
                  key={toy.id}
                  className="toy-card"
                  style={{
                    borderColor: isPicked ? 'var(--accent)' : 'var(--border-color)',
                    boxShadow: isPicked ? 'var(--accent-glow)' : 'var(--shadow-sm)',
                  }}
                >
                  <div className="toy-img-wrap" style={{ height: '155px' }}>
                    <img src={toy.image} alt={toy.name} loading="lazy" />
                    {isPicked && <span className="toy-badge">В боксе ✓</span>}
                  </div>
                  <div className="toy-body" style={{ padding: '14px' }}>
                    <h4 className="toy-title" style={{ fontSize: '0.95rem' }}>
                      {toy.name}
                    </h4>
                    <div className="toy-footer" style={{ marginTop: 'auto' }}>
                      <strong>{toy.price.toLocaleString('ru-RU')} ₽</strong>
                      <button
                        type="button"
                        className={`btn ${isPicked ? 'btn-secondary' : 'btn-primary'}`}
                        style={{ padding: '8px 12px', fontSize: '0.82rem' }}
                        onClick={() => toggleToy(toy.id)}
                      >
                        {isPicked ? 'Убрать' : '+ Выбрать'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <h3 style={{ marginBottom: '10px' }}>3. Текст на праздничной открытке</h3>
          <textarea
            className="input-field"
            rows="3"
            value={cardText}
            onChange={(e) => setCardText(e.target.value)}
            placeholder="Напишите тёплое поздравление..."
          />
        </div>

        <aside className="builder-summary">
          <span className="section-kicker">Ваш набор</span>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '14px' }}>
            {selectedBox.emoji} {selectedBox.name}
          </h2>

          <div style={{ display: 'grid', gap: '8px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
              <span>Упаковка и лента</span>
              <strong>{selectedBox.price} ₽</strong>
            </div>

            {chosenToys.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Выберите хотя бы одну игрушку слева.
              </p>
            ) : (
              chosenToys.map((toy) => (
                <div
                  key={toy.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    fontSize: '0.88rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>• {toy.name}</span>
                  <strong>{toy.price.toLocaleString('ru-RU')} ₽</strong>
                </div>
              ))
            )}
          </div>

          {cardText.trim() && (
            <div
              style={{
                background: 'var(--bg-elevated)',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                marginBottom: '16px',
                borderLeft: `4px solid ${selectedBox.color}`,
              }}
            >
              <strong>Открытка:</strong> {cardText}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '1.25rem',
              fontWeight: 900,
              marginBottom: '16px',
            }}
          >
            <span>Итого:</span>
            <span style={{ color: 'var(--accent)' }}>
              {totalPrice.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={chosenToys.length === 0}
            onClick={handleAddGiftBox}
          >
            {addedSuccess ? '✓ Бокс добавлен в корзину!' : '🎁 Добавить бокс в корзину'}
          </button>
        </aside>
      </div>
    </div>
  );
}