import { motion } from 'framer-motion';

/* ── KAWAII WEATHER MASCOTS ── */

export function KawaiiSun({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 100" className={className}
      animate={{ rotate: [0, 5, -5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
      {[0,45,90,135,180,225,270,315].map((a, i) => (
        <motion.line key={a} x1="50" y1="10" x2="50" y2="18" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round"
          transform={`rotate(${a} 50 50)`}
          animate={{ opacity: [0.5,1,0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: i*0.15 }} />
      ))}
      <circle cx="50" cy="50" r="25" fill="#FFD54F" />
      <circle cx="36" cy="55" r="5" fill="#FFAB91" opacity="0.6" />
      <circle cx="64" cy="55" r="5" fill="#FFAB91" opacity="0.6" />
      <circle cx="42" cy="47" r="2.5" fill="#5D4037" />
      <circle cx="58" cy="47" r="2.5" fill="#5D4037" />
      <circle cx="43.5" cy="45.5" r="1" fill="white" />
      <circle cx="59.5" cy="45.5" r="1" fill="white" />
      <path d="M44 54 Q50 60 56 54" stroke="#5D4037" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </motion.svg>
  );
}

export function KawaiiMoon({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 100" className={className}
      animate={{ rotate: [0,3,-3,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <motion.text x="20" y="22" fontSize="12" fill="#FFD54F" animate={{ scale:[0.8,1.2,0.8], opacity:[0.5,1,0.5] }} transition={{ duration:2, repeat:Infinity }}>✦</motion.text>
      <motion.text x="75" y="18" fontSize="10" fill="#B388FF" animate={{ scale:[1,0.7,1] }} transition={{ duration:2.5, repeat:Infinity, delay:0.5 }}>✦</motion.text>
      <path d="M55 25 A25 25 0 1 0 55 75 A20 20 0 1 1 55 25" fill="#E1BEE7" />
      <circle cx="35" cy="58" r="4" fill="#FFAB91" opacity="0.5" />
      <path d="M38 48 Q42 44 46 48" stroke="#5D4037" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <motion.text x="62" y="42" fontSize="10" fontWeight="800" fill="#B388FF" fontFamily="Quicksand"
        animate={{ y:[42,36,42], opacity:[0.4,1,0.4] }} transition={{ duration:3, repeat:Infinity }}>z</motion.text>
      <motion.text x="68" y="34" fontSize="8" fontWeight="800" fill="#B388FF" fontFamily="Quicksand"
        animate={{ y:[34,28,34], opacity:[0.3,0.8,0.3] }} transition={{ duration:3, repeat:Infinity, delay:0.5 }}>z</motion.text>
    </motion.svg>
  );
}

export function KawaiiCloud({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 70" className={className}
      animate={{ y:[0,-5,0] }} transition={{ duration:4, repeat:Infinity, ease:'easeInOut' }}>
      <ellipse cx="50" cy="40" rx="30" ry="20" fill="white" />
      <circle cx="30" cy="38" r="18" fill="white" />
      <circle cx="70" cy="38" r="16" fill="white" />
      <circle cx="45" cy="25" r="16" fill="white" />
      <circle cx="60" cy="28" r="13" fill="white" />
      <circle cx="35" cy="43" r="4" fill="#FFAB91" opacity="0.5" />
      <circle cx="65" cy="43" r="4" fill="#FFAB91" opacity="0.5" />
      <circle cx="42" cy="38" r="2" fill="#5D4037" />
      <circle cx="58" cy="38" r="2" fill="#5D4037" />
      <path d="M46 44 Q50 48 54 44" stroke="#5D4037" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </motion.svg>
  );
}

export function KawaiiRainCloud({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 90" className={className}
      animate={{ y:[0,-3,0] }} transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }}>
      <ellipse cx="50" cy="35" rx="28" ry="18" fill="#B3E5FC" />
      <circle cx="30" cy="33" r="16" fill="#B3E5FC" />
      <circle cx="68" cy="33" r="14" fill="#B3E5FC" />
      <circle cx="45" cy="20" r="14" fill="#B3E5FC" />
      <circle cx="40" cy="33" r="2.5" fill="#37474F" />
      <circle cx="56" cy="33" r="2.5" fill="#37474F" />
      <motion.ellipse cx="40" cy="38" rx="1.2" ry="3" fill="#81D4FA"
        animate={{ y:[0,6,0], opacity:[0,1,0] }} transition={{ duration:1.5, repeat:Infinity }} />
      <motion.ellipse cx="56" cy="38" rx="1.2" ry="3" fill="#81D4FA"
        animate={{ y:[0,6,0], opacity:[0,1,0] }} transition={{ duration:1.5, repeat:Infinity, delay:0.3 }} />
      <path d="M44 40 Q48 37 52 40" stroke="#37474F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {[32,44,56,68,38,50,62].map((x,i) => (
        <motion.ellipse key={i} cx={x} cy={55} rx="1.5" ry="3.5" fill="#81D4FA"
          animate={{ y:[0,30], opacity:[1,0] }} transition={{ duration:1+i*0.15, repeat:Infinity, delay:i*0.2 }} />
      ))}
    </motion.svg>
  );
}

export function KawaiiSnowCloud({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 90" className={className}
      animate={{ y:[0,-4,0] }} transition={{ duration:4.5, repeat:Infinity, ease:'easeInOut' }}>
      <ellipse cx="50" cy="32" rx="28" ry="18" fill="#E8EAF6" />
      <circle cx="30" cy="30" r="16" fill="#E8EAF6" />
      <circle cx="68" cy="30" r="14" fill="#E8EAF6" />
      <circle cx="45" cy="18" r="14" fill="#E8EAF6" />
      <circle cx="40" cy="30" r="3" fill="#37474F" />
      <circle cx="56" cy="30" r="3" fill="#37474F" />
      <circle cx="34" cy="36" r="3.5" fill="#FFAB91" opacity="0.4" />
      <circle cx="62" cy="36" r="3.5" fill="#FFAB91" opacity="0.4" />
      <circle cx="48" cy="38" r="2.5" fill="#37474F" opacity="0.7" />
      {[30,42,55,67,36,50,60].map((x,i) => (
        <motion.text key={i} x={x} y={58} fontSize="7" fill="#B388FF"
          animate={{ y:[0,28], opacity:[1,0], rotate:[0,180] }}
          transition={{ duration:2.5+i*0.2, repeat:Infinity, delay:i*0.3 }}>✦</motion.text>
      ))}
    </motion.svg>
  );
}

export function KawaiiThunder({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 90" className={className}>
      <ellipse cx="50" cy="32" rx="28" ry="18" fill="#CFD8DC" />
      <circle cx="30" cy="30" r="16" fill="#CFD8DC" />
      <circle cx="68" cy="30" r="14" fill="#CFD8DC" />
      <g stroke="#37474F" strokeWidth="2" strokeLinecap="round">
        <line x1="37" y1="27" x2="43" y2="33" /><line x1="43" y1="27" x2="37" y2="33" />
        <line x1="53" y1="27" x2="59" y2="33" /><line x1="59" y1="27" x2="53" y2="33" />
      </g>
      <ellipse cx="48" cy="40" rx="4" ry="3" fill="#37474F" opacity="0.7" />
      <motion.polygon points="48,48 42,62 47,62 44,78 56,58 50,58 54,48" fill="#FFD54F" stroke="#FFC107" strokeWidth="1"
        animate={{ opacity:[1,0.3,1], scale:[1,1.05,1] }} transition={{ duration:0.8, repeat:Infinity }} />
    </motion.svg>
  );
}

export function KawaiiFog({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 80" className={className}>
      <ellipse cx="50" cy="30" rx="25" ry="16" fill="#CFD8DC" opacity="0.7" />
      <circle cx="33" cy="28" r="14" fill="#CFD8DC" opacity="0.7" />
      <circle cx="65" cy="28" r="12" fill="#CFD8DC" opacity="0.7" />
      <path d="M38 28 Q42 24 46 28" stroke="#546E7A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M52 28 Q56 24 60 28" stroke="#546E7A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {[50,58,66].map((y,i) => (
        <motion.line key={i} x1="20" y1={y} x2="80" y2={y} stroke="#B0BEC5" strokeWidth="3" strokeLinecap="round" strokeDasharray="12 8"
          animate={{ x1:[20,25,20], x2:[80,75,80], opacity:[0.3,0.6,0.3] }}
          transition={{ duration:3+i*0.5, repeat:Infinity, delay:i*0.4 }} />
      ))}
    </motion.svg>
  );
}

export function KawaiiCloudSun({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 80" className={className}>
      <circle cx="65" cy="30" r="18" fill="#FFD54F" />
      {[0,60,120,180,240,300].map((a,i) => (
        <motion.line key={a} x1="65" y1="8" x2="65" y2="14" stroke="#FFD54F" strokeWidth="2.5" strokeLinecap="round"
          transform={`rotate(${a} 65 30)`} animate={{ opacity:[0.4,1,0.4] }} transition={{ duration:1.5, repeat:Infinity, delay:i*0.2 }} />
      ))}
      <ellipse cx="42" cy="48" rx="26" ry="16" fill="white" />
      <circle cx="25" cy="46" r="14" fill="white" />
      <circle cx="58" cy="46" r="12" fill="white" />
      <circle cx="38" cy="36" r="12" fill="white" />
      <circle cx="36" cy="47" r="1.8" fill="#5D4037" />
      <circle cx="48" cy="47" r="1.8" fill="#5D4037" />
      <path d="M38 52 Q42 55 46 52" stroke="#5D4037" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="52" r="3" fill="#FFAB91" opacity="0.4" />
      <circle cx="54" cy="52" r="3" fill="#FFAB91" opacity="0.4" />
    </motion.svg>
  );
}

export function KawaiiCloudMoon({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 80" className={className}>
      <path d="M72 22 A14 14 0 1 0 72 50 A11 11 0 1 1 72 22" fill="#E1BEE7" />
      <motion.text x="82" y="20" fontSize="8" fill="#FFD54F" animate={{ scale:[0.8,1.2,0.8] }} transition={{ duration:2, repeat:Infinity }}>✦</motion.text>
      <ellipse cx="42" cy="48" rx="26" ry="16" fill="white" />
      <circle cx="25" cy="46" r="14" fill="white" />
      <circle cx="58" cy="46" r="12" fill="white" />
      <circle cx="38" cy="36" r="12" fill="white" />
      <circle cx="36" cy="47" r="1.8" fill="#5D4037" />
      <circle cx="48" cy="47" r="1.8" fill="#5D4037" />
      <path d="M38 52 Q42 55 46 52" stroke="#5D4037" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="52" r="3" fill="#FFAB91" opacity="0.4" />
      <circle cx="54" cy="52" r="3" fill="#FFAB91" opacity="0.4" />
    </motion.svg>
  );
}

export function KawaiiDrizzle({ size = 80, className = '' }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 85" className={className}
      animate={{ y:[0,-3,0] }} transition={{ duration:3.5, repeat:Infinity, ease:'easeInOut' }}>
      <ellipse cx="50" cy="32" rx="26" ry="17" fill="#B3E5FC" />
      <circle cx="32" cy="30" r="15" fill="#B3E5FC" />
      <circle cx="66" cy="30" r="13" fill="#B3E5FC" />
      <circle cx="42" cy="32" r="2" fill="#37474F" />
      <circle cx="56" cy="32" r="2" fill="#37474F" />
      <path d="M45 38 Q49 40 53 38" stroke="#37474F" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {[36,46,56,66,41,51,61].map((x,i) => (
        <motion.circle key={i} cx={x} cy={52} r="1.5" fill="#81D4FA"
          animate={{ y:[0,25], opacity:[0.8,0] }} transition={{ duration:1.2, repeat:Infinity, delay:i*0.25 }} />
      ))}
    </motion.svg>
  );
}

/* ── DECORATIVE ELEMENTS ── */

export function FloatingStars({ count = 12 }) {
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i, left: `${Math.random()*100}%`, top: `${Math.random()*100}%`,
    size: 6+Math.random()*10, delay: Math.random()*5, duration: 3+Math.random()*4,
    color: ['#FFD54F','#FF6B9D','#B388FF','#81D4FA','#69F0AE'][Math.floor(Math.random()*5)],
  }));
  return (
    <div className="sparkle-container">
      {stars.map(s => (
        <motion.div key={s.id} className="absolute"
          style={{ left:s.left, top:s.top, fontSize:`${s.size}px`, color:s.color }}
          animate={{ opacity:[0.2,0.9,0.2], scale:[0.7,1.3,0.7], rotate:[0,180,360] }}
          transition={{ duration:s.duration, repeat:Infinity, delay:s.delay, ease:'easeInOut' }}>
          ✦
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingHearts({ count = 6 }) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i, left: `${10+Math.random()*80}%`, size: 8+Math.random()*12,
    delay: Math.random()*8, duration: 6+Math.random()*6,
    color: ['#FF6B9D','#FFB3D0','#B388FF','#FFAB91'][Math.floor(Math.random()*4)],
  }));
  return (
    <div className="sparkle-container">
      {hearts.map(h => (
        <motion.div key={h.id} className="absolute"
          style={{ left:h.left, bottom:'-20px', fontSize:`${h.size}px`, color:h.color }}
          animate={{ y:[0,-800], x:[0,Math.sin(h.id)*40], opacity:[0,0.7,0.7,0], rotate:[0,15,-15,0] }}
          transition={{ duration:h.duration, repeat:Infinity, delay:h.delay, ease:'easeInOut' }}>
          ♥
        </motion.div>
      ))}
    </div>
  );
}

export function SparkleParticles({ count = 20 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i, left: `${Math.random()*100}%`, top: `${Math.random()*100}%`,
    delay: Math.random()*6, duration: 2+Math.random()*3,
  }));
  return (
    <div className="sparkle-container">
      {particles.map(p => (
        <motion.div key={p.id} style={{
          position:'absolute', left:p.left, top:p.top, width:'4px', height:'4px', borderRadius:'50%',
          background:'radial-gradient(circle, #fff 0%, rgba(255,107,157,0.4) 70%, transparent 100%)',
        }}
          animate={{ opacity:[0,1,0], scale:[0.5,1.5,0.5] }}
          transition={{ duration:p.duration, repeat:Infinity, delay:p.delay, ease:'easeInOut' }} />
      ))}
    </div>
  );
}

export function PawPrint({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <ellipse cx="7" cy="8" rx="2.5" ry="3" />
      <ellipse cx="12" cy="6" rx="2.5" ry="3" />
      <ellipse cx="17" cy="8" rx="2.5" ry="3" />
      <path d="M6.5 15 C6.5 12 9 10 12 10 C15 10 17.5 12 17.5 15 C17.5 18 15 19.5 12 19.5 C9 19.5 6.5 18 6.5 15 Z" />
    </svg>
  );
}

export function KawaiiStar({ size = 16, className = '', fill = '#FFD54F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12 2 L14.5 8.5 L21.5 9.5 L16.5 14 L17.8 21 L12 17.5 L6.2 21 L7.5 14 L2.5 9.5 L9.5 8.5 Z" fill={fill} />
    </svg>
  );
}
