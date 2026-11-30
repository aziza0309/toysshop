import { useState } from 'react';
import { FAQ_ITEMS } from '../data/toys';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setMessage('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="container page-enter" style={{ paddingTop: '28px' }}>
      <div className="section-head">
        <div>
          <span className="section-kicker">О магазине</span>
          <h1 className="section-title">Добро пожаловать в Toys shop ✨</h1>
        </div>
      </div>

      <div className="about-grid">
        <div>
          <h2 style={{ marginBottom: '14px' }}>Частые вопросы (FAQ)</h2>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-btn"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span style={{ color: 'var(--accent)' }}>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-answer">{item.a}</div>}
              </div>
            );
          })}
        </div>

        <form className="contact-card" onSubmit={handleSubmit}>
          <h2>Напишите нам 💬</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Поможем подобрать игрушку по возрасту или соберём корпоративный заказ.
          </p>

          <input
            type="text"
            className="input-field"
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            className="input-field"
            rows="4"
            placeholder="Ваш вопрос или пожелание..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary">
            {sent ? '✓ Сообщение отправлено!' : 'Отправить сообщение'}
          </button>
        </form>
      </div>
    </div>
  );
}