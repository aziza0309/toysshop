import { useState } from 'react';
import { PROMO_CODES } from '../data/toys';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const wrapPrice = giftWrap && cart.length > 0 ? 290 : 0;
  const discountAmount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discount) / 100)
    : 0;
  const total = Math.max(0, subtotal + wrapPrice - discountAmount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Промокод не найден. Попробуйте TOYS20 или MAGIC15');
    }
  };

  const handleCheckout = () => {
    setOrderDone(true);
    setTimeout(() => {
      onClearCart();
      setAppliedPromo(null);
      setPromoInput('');
      setGiftWrap(false);
    }, 300);
  };

  const handleClose = () => {
    setOrderDone(false);
    onClose();
  };

  return (
    <div className="drawer-overlay" onClick={handleClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 900 }}>🛒 Ваша корзина</h2>
          <button type="button" className="btn btn-ghost" onClick={handleClose}>
            ✕
          </button>
        </div>

        <div className="drawer-items">
          {orderDone ? (
            <div style={{ textAlign: 'center', padding: '40px 10px' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🎉</div>
              <h3 style={{ marginBottom: '8px' }}>Заказ успешно оформлен!</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Менеджер Toys shop уже собирает ваши игрушки и скоро свяжется с вами.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleClose}>
                Вернуться в магазин
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 12px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🧸</div>
              <p style={{ fontWeight: 800, marginBottom: '6px' }}>Корзина пока пуста</p>
              <p style={{ fontSize: '0.9rem' }}>
                Добавьте понравившиеся игрушки из каталога или соберите подарочный бокс.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong style={{ fontSize: '0.92rem', display: 'block', lineHeight: 1.25 }}>
                    {item.name}
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 800 }}>
                    {(item.price * item.qty).toLocaleString('ru-RU')} ₽
                  </span>
                  <div className="qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <strong>{item.qty}</strong>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => onRemove(item.id)}
                  title="Удалить"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {!orderDone && cart.length > 0 && (
          <div className="drawer-foot">
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              🎁 Подарочная упаковка (+290 ₽)
            </label>

            <div className="promo-row">
              <input
                type="text"
                className="input-field"
                placeholder="Промокод (TOYS20)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleApplyPromo}
              >
                OK
              </button>
            </div>

            {promoError && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: 700 }}>
                {promoError}
              </span>
            )}
            {appliedPromo && (
              <span style={{ color: '#10b981', fontSize: '0.82rem', fontWeight: 800 }}>
                ✓ {appliedPromo.code}: −{discountAmount.toLocaleString('ru-RU')} ₽
              </span>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 900 }}>
              <span>Итого:</span>
              <span style={{ color: 'var(--accent)' }}>
                {total.toLocaleString('ru-RU')} ₽
              </span>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleCheckout}
            >
              Оформить заказ ✨
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}