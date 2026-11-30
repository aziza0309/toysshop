import { useEffect, useState } from 'react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const hideTimer = setTimeout(() => setHidden(true), 1450);
    const removeTimer = setTimeout(() => setRemoved(true), 2100);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`preloader ${hidden ? 'hide' : ''}`}>
      <div className="preloader-icons">
        <span>🧸</span>
        <span>🚀</span>
        <span>🤖</span>
        <span>🎲</span>
      </div>
      <h1 className="preloader-title">
        Toys <span>shop</span>
      </h1>
      <p className="preloader-sub">Загружаем мир волшебных игрушек...</p>
      <div className="preloader-track">
        <div className="preloader-bar" />
      </div>
    </div>
  );
}