import { useEffect, useState } from 'react';

export const Celebration = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + 'vw',
      animationDelay: Math.random() * 2 + 's',
      color: [`var(--primary)`, `var(--success)`, `var(--warning)`, `var(--node-task)`][Math.floor(Math.random() * 4)],
      rotation: Math.random() * 360 + 'deg',
      side: Math.random() * 10 + 5 + 'px'
    }));
    setParticles(newParticles);
    
    const timer = setTimeout(() => setParticles([]), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="confetti-container">
      {particles.map((p) => (
        <div 
          key={p.id} 
          className="confetti-particle"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.animationDelay,
            width: p.side,
            height: p.side,
            transform: `rotate(${p.rotation})`
          }}
        />
      ))}
      <style>{`
        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 1000;
          overflow: hidden;
        }
        .confetti-particle {
          position: absolute;
          top: -20px;
          opacity: 0.8;
          animation: fall 3s linear forwards;
        }
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
