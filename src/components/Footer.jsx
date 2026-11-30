export default function Footer({ setActiveTab, onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand-logo" style={{ marginBottom: '12px', cursor: 'default' }}>
              <div className="brand-icon">🧸</div>
              <div className="brand-text">
                <strong>Toys shop</strong>
                <span>Радость в каждой коробке</span>
              </div>
            </div>
            <p>
              Онлайн-магазин оригинальных игрушек, конструкторов, роботов и
              подарочных боксов с быстрой доставкой.
            </p>
          </div>

          <div className="footer-col">
            <h4>Вкладки</h4>
            <button type="button" onClick={() => setActiveTab('home')}>Главная</button>
            <button type="button" onClick={() => setActiveTab('catalog')}>Каталог игрушек</button>
            <button type="button" onClick={() => setActiveTab('promo')}>Акции и промокоды</button>
            <button type="button" onClick={() => setActiveTab('builder')}>Конструктор подарка</button>
            <button type="button" onClick={() => setActiveTab('about')}>О магазине и FAQ</button>
          </div>

          <div className="footer-col">
            <h4>Популярные категории</h4>
            <button type="button" onClick={() => onSelectCategory('constructors')}>Конструкторы</button>
            <button type="button" onClick={() => onSelectCategory('plush')}>Плюшевые друзья</button>
            <button type="button" onClick={() => onSelectCategory('robots')}>Роботы и RC</button>
            <button type="button" onClick={() => onSelectCategory('board')}>Настольные игры</button>
            <button type="button" onClick={() => onSelectCategory('creative')}>Творчество</button>
          </div>

          <div className="footer-col">
            <h4>Контакты</h4>
            <p>📍 ул. Волшебная, 24, ТЦ «Радуга»</p>
            <p>📞 +998 (90) 123-45-67</p>
            <p>⏰ Ежедневно с 09:00 до 22:00</p>
            <p>💬 Промокод: TOYS20 (-20%)</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Toys shop. Все права защищены.</span>
          <span>Сделано на React + Vite ✨</span>
        </div>
      </div>
    </footer>
  );
}