import React, { useState, useEffect, useRef } from 'react';

// --- Character SVGs ---
const CharacterSVG = ({ id, color = "#fff", className = "" }) => {
  const svgs = {
    weinstein: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M10 60 Q10 20 50 20 Q90 20 90 60" fill="#444" />
        <circle cx="50" cy="50" r="35" fill="#f5d0b0" stroke="#000" strokeWidth="2" />
        {/* Jowls */}
        <path d="M25 65 Q50 75 75 65" fill="#f5d0b0" stroke="#000" strokeWidth="1" />
        <path d="M30 45 Q40 40 50 45 M50 45 Q60 40 70 45" fill="none" stroke="#000" strokeWidth="1" />
        <circle cx="42" cy="50" r="3" fill="#000" />
        <circle cx="58" cy="50" r="3" fill="#000" />
        <rect x="38" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <rect x="52" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <line x1="48" y1="50" x2="52" y2="50" stroke="#000" strokeWidth="1" />
        <path d="M40 70 Q50 75 60 70" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#333" />
      </svg>
    ),
    kelly: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 45 Q50 10 85 45" fill="#000" />
        <circle cx="50" cy="50" r="32" fill="#4b3621" stroke="#000" strokeWidth="2" />
        <circle cx="40" cy="48" r="3" fill="#000" />
        <circle cx="60" cy="48" r="3" fill="#000" />
        {/* Goatee */}
        <path d="M45 65 Q50 75 55 65 L50 78 Z" fill="#111" />
        <path d="M40 60 Q50 65 60 60" fill="none" stroke="#000" strokeWidth="1" />
        <rect x="25" y="80" width="50" height="20" fill="#fff" />
      </svg>
    ),
    madoff: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 50 Q15 20 50 20 Q85 20 85 50" fill="#eee" />
        <circle cx="50" cy="50" r="32" fill="#ffe4c4" stroke="#000" strokeWidth="2" />
        <path d="M30 45 Q50 40 70 45" fill="none" stroke="#888" strokeWidth="1" />
        <circle cx="42" cy="50" r="2" fill="#000" />
        <circle cx="58" cy="50" r="2" fill="#000" />
        <path d="M42 65 L58 65" stroke="#000" strokeWidth="1" />
        <rect x="25" y="80" width="50" height="20" fill="#000080" />
      </svg>
    ),
    shkreli: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M10 45 Q50 0 90 45" fill="#111" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="48" r="3" fill="#000" />
        <circle cx="58" cy="48" r="3" fill="#000" />
        {/* Smirk */}
        <path d="M40 65 Q55 70 65 60" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="25" y="80" width="50" height="20" fill="#444" />
      </svg>
    ),
    holmes: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 70 L15 20 Q50 10 85 20 L85 70" fill="#f9e076" />
        <circle cx="50" cy="50" r="32" fill="#f1c27d" stroke="#000" strokeWidth="2" />
        <circle cx="40" cy="48" r="7" fill="#fff" stroke="#000" />
        <circle cx="60" cy="48" r="7" fill="#fff" stroke="#000" />
        <circle cx="40" cy="48" r="4" fill="#000" />
        <circle cx="60" cy="48" r="4" fill="#000" />
        <path d="M42 68 L58 68" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#000" />
        {/* Turtleneck collar */}
        <rect x="35" y="75" width="30" height="10" fill="#000" />
      </svg>
    ),
    ghosn: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 50 Q50 15 85 50" fill="#111" />
        <circle cx="50" cy="50" r="32" fill="#e0ac69" stroke="#000" strokeWidth="2" />
        {/* Thick eyebrows */}
        <path d="M30 42 L45 42 M55 42 L70 42" stroke="#000" strokeWidth="5" />
        <circle cx="42" cy="50" r="3" fill="#000" />
        <circle cx="58" cy="50" r="3" fill="#000" />
        <path d="M42 68 L58 68" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#222" />
      </svg>
    ),
    blatter: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 50 Q50 20 85 50" fill="#eee" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="50" r="2" fill="#000" />
        <circle cx="58" cy="50" r="2" fill="#000" />
        <rect x="38" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <rect x="52" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <path d="M42 68 Q50 72 58 68" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="25" y="80" width="50" height="20" fill="#000" />
      </svg>
    ),
    black: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M10 50 Q50 15 90 50" fill="#fff" />
        <circle cx="50" cy="50" r="32" fill="#ffe0bd" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="50" r="3" fill="#000" />
        <circle cx="58" cy="50" r="3" fill="#000" />
        <circle cx="58" cy="50" r="10" fill="none" stroke="#000" strokeWidth="1" opacity="0.5" />
        <path d="M42 68 L58 68" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#1a1a1a" />
      </svg>
    ),
    belfort: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 45 Q50 10 85 45" fill="#222" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="48" r="3" fill="#000" />
        <circle cx="58" cy="48" r="3" fill="#000" />
        <path d="M38 65 Q50 75 62 65" fill="none" stroke="#000" strokeWidth="3" />
        <rect x="20" y="80" width="60" height="20" fill="#000080" />
      </svg>
    ),
    sbf: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M5 50 Q5 0 50 0 Q95 0 95 50" fill="#111" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="50" r="3" fill="#000" />
        <circle cx="58" cy="50" r="3" fill="#000" />
        <path d="M42 68 Q50 72 58 68" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="25" y="80" width="50" height="20" fill="#555" />
      </svg>
    ),
    sorokin: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 70 L15 20 Q50 10 85 20 L85 70" fill="#d4af37" />
        <circle cx="50" cy="50" r="32" fill="#f1c27d" stroke="#000" strokeWidth="2" />
        <rect x="35" y="45" width="12" height="10" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="53" y="45" width="12" height="10" fill="none" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="50" r="2" fill="#000" />
        <circle cx="58" cy="50" r="2" fill="#000" />
        <path d="M42 68 Q50 64 58 68" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#000" />
      </svg>
    ),
    mcfarland: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 45 Q50 10 85 45" fill="#4a3728" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="48" r="3" fill="#000" />
        <circle cx="58" cy="48" r="3" fill="#000" />
        <path d="M38 68 Q50 75 62 68" fill="none" stroke="#fff" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#008080" />
      </svg>
    ),
    kwon: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 45 Q50 15 85 45" fill="#111" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="48" r="3" fill="#000" />
        <circle cx="58" cy="48" r="3" fill="#000" />
        <path d="M40 65 Q50 70 60 65" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="25" y="80" width="50" height="20" fill="#1e90ff" />
      </svg>
    ),
    neumann: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M10 60 L10 20 Q50 10 90 20 L90 60" fill="#222" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="40" cy="48" r="3" fill="#000" />
        <circle cx="60" cy="48" r="3" fill="#000" />
        <path d="M40 65 Q50 70 60 65" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="20" y="80" width="60" height="20" fill="#000" />
      </svg>
    ),
    murdoch: (
      <svg viewBox="0 0 100 100" className={className}>
        <path d="M15 50 Q50 20 85 50" fill="#eee" />
        <circle cx="50" cy="50" r="32" fill="#ffdbac" stroke="#000" strokeWidth="2" />
        <circle cx="42" cy="50" r="2" fill="#000" />
        <circle cx="58" cy="50" r="2" fill="#000" />
        <rect x="38" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <rect x="52" y="47" width="10" height="7" fill="none" stroke="#000" strokeWidth="1" />
        <path d="M42 68 Q50 72 58 68" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="25" y="80" width="50" height="20" fill="#000" />
      </svg>
    )
  };
  return svgs[id] || null;
};

const characters = [
  { id: 'weinstein', name: 'Harvey Weinstein', desc: 'Serial predator of Hollywood' },
  { id: 'kelly', name: 'R. Kelly', desc: 'Sang about crimes he committed' },
  { id: 'madoff', name: 'Bernie Madoff', desc: 'Stole billions, ruined lives' },
  { id: 'shkreli', name: 'Martin Shkreli', desc: 'Hiked life-saving drug prices 5000%' },
  { id: 'holmes', name: 'Elizabeth Holmes', desc: 'Faked a medical revolution' },
  { id: 'ghosn', name: 'Carlos Ghosn', desc: 'Corporate greed on a global scale' },
  { id: 'blatter', name: 'Sepp Blatter', desc: 'Corrupted the beautiful game' },
  { id: 'black', name: 'Conrad Black', desc: 'Looted his own empire' },
  { id: 'belfort', name: 'Jordan Belfort', desc: 'The real Wolf of Wall Street' },
  { id: 'sbf', name: 'Sam Bankman-Fried', desc: "Gambled away billions of others' money" },
  { id: 'sorokin', name: 'Anna Sorokin', desc: 'The fake heiress who conned New York' },
  { id: 'mcfarland', name: 'Billy McFarland', desc: 'Fyre Festival fraudster and con artist' },
  { id: 'kwon', name: 'Do Kwon', desc: 'Terraform Labs founder who crashed the crypto market' },
  { id: 'neumann', name: 'Adam Neumann', desc: 'WeWork founder who sold a dream and left a mess' },
  { id: 'murdoch', name: 'Rupert Murdoch', desc: 'Media mogul who shaped the world for the worse' },
];

export default function App() {
  const [page, setPage] = useState('game'); // 'game' or 'about'
  const [gameState, setGameState] = useState('menu'); // 'menu', 'countdown', 'playing', 'win', 'gameover'
  const [hasStarted, setHasStarted] = useState(false);
  const [selectedChar, setSelectedChar] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [countdown, setCountdown] = useState(3);
  const [hits, setHits] = useState(0);
  const [charPos, setCharPos] = useState(50); // percentage from top
  const [charHorizontalPos, setCharHorizontalPos] = useState(50); // percentage from left
  const [pows, setPows] = useState([]);
  const [isShaking, setIsShaking] = useState(false);

  const gameLoopRef = useRef();
  const velocityRef = useRef(0);
  const horizontalVelocityRef = useRef(0);
  const gravity = 0.03;
  const jumpStrength = -2.0;
  const terminalVelocity = 1.5;
  const [hitFlash, setHitFlash] = useState(false);

  const musicRef = useRef(null);
  const slapRef = useRef(null);
  const clickRef = useRef(null);

  useEffect(() => {
    // Initialize audio with more reliable URLs
    musicRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    musicRef.current.loop = true;
    musicRef.current.volume = 0.3;
    musicRef.current.load();

    slapRef.current = new Audio('https://raw.githubusercontent.com/IonDen/ion.sound/master/sounds/kick.mp3');
    slapRef.current.volume = 0.6;
    slapRef.current.load();

    clickRef.current = new Audio('https://raw.githubusercontent.com/IonDen/ion.sound/master/sounds/button_tiny.mp3');
    clickRef.current.volume = 0.4;
    clickRef.current.load();

    return () => {
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (musicRef.current) {
      if (soundEnabled) {
        musicRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        musicRef.current.pause();
      }
    }
  }, [soundEnabled]);

  const playHit = () => {
    if (soundEnabled && slapRef.current) {
      slapRef.current.currentTime = 0;
      slapRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
  };

  const playClick = () => {
    if (soundEnabled && clickRef.current) {
      clickRef.current.currentTime = 0;
      clickRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
  };

  // --- Game Logic ---
  useEffect(() => {
    if (gameState === 'playing' && hasStarted) {
      const loop = () => {
        velocityRef.current = Math.min(terminalVelocity, velocityRef.current + gravity);
        
        // Horizontal drift damping
        horizontalVelocityRef.current *= 0.99;

        setCharPos((prev) => {
          const next = prev + velocityRef.current;
          
          // Game Over if hits bottom
          if (next > 85) {
            setGameState('gameover');
            return 85;
          }
          
          // Ceiling limit
          if (next < 5) {
            velocityRef.current = Math.max(0, velocityRef.current);
            return 5;
          }
          
          return next;
        });

        setCharHorizontalPos((prev) => {
          const next = prev + horizontalVelocityRef.current;
          
          // Bounce off walls
          if (next > 90) {
            horizontalVelocityRef.current *= -0.5;
            return 90;
          }
          if (next < 10) {
            horizontalVelocityRef.current *= -0.5;
            return 10;
          }
          
          return next;
        });

        gameLoopRef.current = requestAnimationFrame(loop);
      };
      gameLoopRef.current = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(gameLoopRef.current);
    }
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [gameState, hasStarted]);

  const handleJump = (e) => {
    if (gameState !== 'playing') return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX || rect.left + rect.width / 2;
    const clickY = e.clientY || rect.top + rect.height / 2;

    // Hit box detection: only jump if clicking near the character
    const charCenterX = rect.left + (charHorizontalPos / 100) * rect.width;
    const charCenterY = rect.top + (charPos / 100) * rect.height;
    const dist = Math.sqrt(Math.pow(clickX - charCenterX, 2) + Math.pow(clickY - charCenterY, 2));

    // Hit box radius (200px radius for a 150px character feels very generous)
    // We only apply this after the game has started so the first click to start is easier
    if (hasStarted && dist > 200) return;

    if (!hasStarted) {
      setHasStarted(true);
    }

    playHit();
    velocityRef.current = jumpStrength;
    // Slight horizontal impulse
    horizontalVelocityRef.current = (Math.random() - 0.5) * 1.5;

    setHitFlash(true);
    setTimeout(() => setHitFlash(false), 100);
    
    setHits((prev) => {
      const next = prev + 1;
      if (next >= 15) {
        setGameState('win');
      }
      return next;
    });

    // Pow effect
    const x = clickX;
    const y = clickY;
    const newPow = { id: Date.now(), x, y, text: ['POW!', 'BAM!', 'SMACK!', 'WHACK!'][Math.floor(Math.random() * 4)] };
    setPows((prev) => [...prev, newPow]);
    setTimeout(() => setPows((prev) => prev.filter(p => p.id !== newPow.id)), 800);

    // Shake effect
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 100);
  };

  // --- Countdown Logic ---
  useEffect(() => {
    if (gameState === 'countdown') {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setGameState('playing');
        setHits(0);
        setCharPos(50);
        setCharHorizontalPos(50);
        velocityRef.current = 0;
        horizontalVelocityRef.current = 0;
      }
    }
  }, [gameState, countdown]);

  const selectCharacter = (char) => {
    setSelectedChar(char);
    setGameState('countdown');
    setCountdown(3);
    setCharPos(50);
    setCharHorizontalPos(50);
    setHasStarted(false);
  };

  const resetGame = () => {
    setGameState('menu');
    setSelectedChar(null);
    setHits(0);
    setCharHorizontalPos(50);
    setHasStarted(false);
  };

  const renderNav = () => (
    <nav style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', padding: '20px', background: 'rgba(0,0,0,0.5)', borderBottom: '2px solid var(--neon-blue)' }}>
      <button onClick={() => { playClick(); setPage('game'); resetGame(); }} className="btn-3d" style={{ background: page === 'game' ? 'var(--neon-green)' : 'var(--neon-blue)' }}>GAME</button>
      <button onClick={() => { playClick(); setPage('about'); }} className="btn-3d" style={{ background: page === 'about' ? 'var(--neon-green)' : 'var(--neon-blue)' }}>ABOUT</button>
      
      <div style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)' }}>
        <button 
          onClick={() => { setSoundEnabled(!soundEnabled); if (!soundEnabled) playClick(); }} 
          className="btn-3d" 
          style={{ 
            background: soundEnabled ? 'var(--neon-pink)' : '#333',
            fontSize: '10px',
            padding: '8px 12px',
            minWidth: '100px'
          }}
        >
          {soundEnabled ? '🔊 SOUND ON' : '🔇 SOUND OFF'}
        </button>
      </div>
    </nav>
  );

  if (page === 'about') {
    return (
      <div style={{ minHeight: '100vh' }}>
        {renderNav()}
        <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="glow-text-pink" style={{ fontSize: '40px', marginBottom: '40px' }}>THE CREW</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {[
              { name: 'Andi', bio: 'The mastermind behind the cosmic justice system. Expert in 2000s web nostalgia and pixel-perfect retribution.' },
              { name: 'Carly', bio: 'The architect of the starfield. She ensures that every bastard is vaporized with maximum style and grace.' },
              { name: 'Marton', bio: 'The spectral overseer of the digital void. He keeps the physics floaty and the justice flowing.' }
            ].map((member, i) => (
              <div key={member.name} className="card" style={{ border: '4px solid var(--neon-green)' }}>
                <div style={{ width: '100px', height: '100px', background: '#333', margin: '0 auto 20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff' }}>
                  <span className="pixel-font" style={{ fontSize: '24px' }}>{member.name[0]}</span>
                </div>
                <h3 className="glow-text-blue">{member.name}</h3>
                <p style={{ marginTop: '15px', color: '#ccc' }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
        <footer style={{ marginTop: '50px' }}>
        </footer>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {renderNav()}
      
      <main 
        style={{ 
          flex: 1, 
          position: 'relative', 
          overflow: 'hidden', 
          cursor: gameState === 'playing' ? 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="%23ff0000" stroke="black" stroke-width="1.5"><path d="M19,8 C19,4 16,2 12,2 C8,2 5,4 5,8 L5,14 C5,16 6,18 8,19 L8,22 L16,22 L16,19 C18,18 19,16 19,14 L19,8 Z" /><path d="M5,10 C3,10 2,11 2,13 C2,15 3,16 5,16" fill="%23ff0000" stroke="black" /><rect x="8" y="19" width="8" height="2" fill="white" stroke="black" /></svg>\'), auto' : 'auto' 
        }}
        onClick={handleJump}
      >
        {gameState === 'menu' && (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h1 className="glow-text-blue float-title" style={{ fontSize: 'clamp(24px, 5vw, 48px)', marginBottom: '10px' }}>CONSTELLATION OF BASTARDS</h1>
            <p className="pixel-font glow-text-green" style={{ marginBottom: '40px', fontSize: '12px' }}>SELECT YOUR TARGET FOR COSMIC JUSTICE</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
              {characters.map(char => (
                <div key={char.id} className="card" onClick={(e) => { e.stopPropagation(); playClick(); selectCharacter(char); }}>
                  <div style={{ width: '120px', height: '120px', margin: '0 auto 15px' }}>
                    <CharacterSVG id={char.id} />
                  </div>
                  <h3 className="glow-text-yellow" style={{ fontSize: '14px' }}>{char.name}</h3>
                  <p style={{ fontSize: '12px', marginTop: '10px', color: '#aaa' }}>{char.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {gameState === 'countdown' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.9)', zIndex: 100 }}>
            <h1 className="glow-text-pink" style={{ fontSize: '120px', animation: 'powFade 1s infinite' }}>
              {countdown > 0 ? countdown : 'GO!'}
            </h1>
          </div>
        )}

        {gameState === 'playing' && (
          <div 
            style={{ 
              height: '100%', 
              background: hitFlash ? 'var(--neon-pink)' : `linear-gradient(to top, #1a2a6c, #b21f1f, #fdbb2d ${charPos}%, #000 ${Math.max(0, charPos - 40)}%)`,
              transition: hitFlash ? 'none' : 'background 0.2s ease-out',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              opacity: hitFlash ? 0.8 : 1
            }} 
          >
            <div className="pixel-font" style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '20px', zIndex: 10 }}>
              <span className="glow-text-green">HITS: {hits} / 15</span>
              <br />
              <span className="glow-text-blue" style={{ fontSize: '12px' }}>TARGET: {selectedChar?.name}</span>
            </div>

            <div 
              style={{ 
                position: 'absolute', 
                left: `${charHorizontalPos}%`, 
                top: `${charPos}%`, 
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
                pointerEvents: 'none'
              }}
            >
              <div 
                style={{ 
                  width: '150px', 
                  height: '150px', 
                  filter: isShaking ? 'drop-shadow(0 0 20px red)' : 'none'
                }}
                className={isShaking ? 'shake' : ''}
              >
                <CharacterSVG id={selectedChar?.id} />
              </div>
            </div>

            {!hasStarted && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <h2 className="glow-text-yellow pixel-font" style={{ fontSize: '24px', animation: 'powFade 1s infinite alternate' }}>CLICK TO START!</h2>
              </div>
            )}

            {pows.map(pow => (
              <div key={pow.id} className="pow-text" style={{ left: pow.x, top: pow.y }}>
                {pow.text}
              </div>
            ))}
          </div>
        )}

        {gameState === 'win' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.95)', zIndex: 200, textAlign: 'center', padding: '20px', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, zIndex: -1, opacity: 0.5, pointerEvents: 'none' }}>
              <div className="explode" style={{ width: '100%', height: '100%', background: 'radial-gradient(circle, var(--neon-yellow), transparent)' }} />
            </div>
            
            <div className="explode" style={{ width: '250px', height: '250px', marginBottom: '20px', pointerEvents: 'none' }}>
              <CharacterSVG id={selectedChar?.id} />
            </div>

            <h1 className="glow-text-green" style={{ fontSize: '48px', marginBottom: '10px' }}>KABOOM!</h1>
            <h2 className="glow-text-blue" style={{ margin: '10px 0', fontSize: '20px' }}>{selectedChar?.name} has been vaporized!</h2>
            <p className="pixel-font glow-text-pink" style={{ fontSize: '14px' }}>The universe is slightly cleaner now.</p>
            <button onClick={(e) => { e.stopPropagation(); playClick(); resetGame(); }} className="btn-3d" style={{ marginTop: '40px' }}>NEXT TARGET</button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(50,0,0,0.9)', zIndex: 200, textAlign: 'center', padding: '20px' }}>
            <h1 className="glow-text-pink" style={{ fontSize: '40px', animation: 'shake 0.1s infinite' }}>GAME OVER</h1>
            <h2 className="glow-text-yellow" style={{ margin: '20px 0' }}>{selectedChar?.name} escapes justice... for now.</h2>
            <div style={{ display: 'flex', gap: '20px' }}>
              <button 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  playClick();
                  setGameState('countdown'); 
                  setCountdown(3);
                  setHasStarted(false);
                  setCharPos(50);
                  setCharHorizontalPos(50);
                }} 
                className="btn-3d"
              >
                TRY AGAIN
              </button>
              <button onClick={(e) => { e.stopPropagation(); playClick(); resetGame(); }} className="btn-3d" style={{ background: 'var(--neon-pink)' }}>BACK TO MENU</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
