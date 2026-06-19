'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const stickers = [
  '/uploads/stickers/cat-duo-1.png','/uploads/stickers/cat-duo-2.png','/uploads/stickers/cat-duo-3.png',
  '/uploads/stickers/cat-heart.png','/uploads/stickers/cat-moon.png','/uploads/stickers/cat-mushroom.png','/uploads/stickers/cat-wave.png'
];

const growingPhotos = Array.from({ length: 9 }, (_, i) => `/uploads/growing-up/photo-${i + 1}.jpg`);
const usPhotos = Array.from({ length: 9 }, (_, i) => `/uploads/us/us-${i + 1}.jpg`);

const polaroidNotes = [' my pookie', 'tiny smile', 'soft memory', 'my favourite', 'stolen moment', 'always you', 'pure comfort', 'little chaos', 'kept forever'];

const reasons = [
  ['1', 'You feel like home', 'Not the loud kind of home. The safe one. The kind where my heart can finally breathe.'],
  ['2', 'You made ordinary days special', 'Some days were not perfect, but having you in them made them worth remembering.'],
  ['3', 'You carry a soft heart', 'You care in small ways, and those small ways stay in people forever.'],
  ['4', 'You are my school-day miracle', 'From 2019 till now, you somehow became a memory, a person, and a blessing all at once.'],
  ['5', 'You do not have to try', 'Your presence alone changes the mood. You make things feel lighter without even knowing it.'],
  ['6', 'You are stronger than you think', 'I notice the things you carry quietly. I admire you more than I say.'],
  ['7', 'You are rare', 'Not because you are perfect, but because your heart is real. That is rare.'],
  ['8', 'You are my comfort person', 'Talking to you, laughing with you, even remembering you — it all feels warm.']
];

function Sticker({ src, className = '', style, label = 'sticker' }) {
  const [bump, setBump] = useState(false);
  const [hearts, setHearts] = useState([]);
  function pop() {
    setBump(true); setTimeout(() => setBump(false), 520);
    const id = Date.now();
    const burst = Array.from({ length: 5 }, (_, i) => ({ id: `${id}-${i}`, x: Math.round(Math.random() * 54 - 27), delay: i * 55 }));
    setHearts((c) => [...c, ...burst]);
    setTimeout(() => setHearts((c) => c.filter((h) => !burst.some((b) => b.id === h.id))), 950);
  }
  return <button type="button" className={`sticker ${bump ? 'boop' : ''} ${className}`} style={style} onClick={pop} aria-label={label}>
    <img src={src} alt="" draggable="false" />
    {hearts.map((h) => <span key={h.id} className="mini-heart" style={{ '--x': `${h.x}px`, animationDelay: `${h.delay}ms` }}>♥</span>)}
  </button>;
}

function GothicDecor() {
  const bits = ['✦','♥','☾','✧','♡','✦','♥','☾','✧','♡','✦','♥'];
  const pageStickers = [
    ['cat-moon.png','top'], ['cat-duo-1.png','left'], ['cat-heart.png','right'],
    ['cat-wave.png','corner tl'], ['cat-mushroom.png','corner tr'], ['cat-duo-2.png','corner bl'], ['cat-duo-3.png','corner br'],
    ['cat-heart.png','mid m1'], ['cat-wave.png','mid m2'], ['cat-moon.png','mid m3'], ['cat-mushroom.png','big-mid']
  ];
  return <div className="gothic-decor" aria-hidden="true">
    {bits.map((b, i) => <span key={i} className={`float-bit b${i}`}>{b}</span>)}
    {pageStickers.map(([name, cls], i) => <Sticker key={`${name}-${i}`} src={`/uploads/stickers/${name}`} className={`corner-sticker ${cls}`} />)}
  </div>;
}

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const a = audioRef.current; if (!a) return;
    const update = () => setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0);
    a.addEventListener('timeupdate', update); a.addEventListener('ended', () => setPlaying(false));
    return () => a.removeEventListener('timeupdate', update);
  }, []);
  async function toggle() {
    const a = audioRef.current; if (!a) return;
    if (playing) { a.pause(); setPlaying(false); return; }
    try { await a.play(); setPlaying(true); } catch { alert('Add music file: public/uploads/music/spring-girl.mp3'); }
  }
  return <aside className="music-card">
    <audio ref={audioRef} src="/uploads/music/spring-girl.mp3" preload="metadata" />
    <div className="disc"><img src="/uploads/music/spring-girl-cover.jpg" alt="song cover" /></div>
    <div className="music-info"><p>softly playing for you</p><h3>Spring Girl</h3><small>because this whole page has your feeling in it</small><div className="music-line"><i style={{ width: `${progress}%` }} /></div></div>
    <button onClick={toggle} className="play-button">{playing ? 'Pause' : 'Play'}</button>
  </aside>;
}

function Countdown({ onEnter }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const target = useMemo(() => new Date(`${new Date().getFullYear()}-06-20T00:00:00`), []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000), h = Math.floor(diff / 3600000 % 24), m = Math.floor(diff / 60000 % 60), s = Math.floor(diff / 1000 % 60);
  return <section className="screen hero-screen"><div className="panel hero-panel">
    <p className="kicker">☾ a dark little birthday spell ☾</p>
    <h1>Happy Birthday, Kukku</h1>
    <p className="warm-text">I wanted this to feel like you — cute, gothic, a little magical, and full of the memories I keep close.</p>
    <div className="countdown">{[[d,'days'],[h,'hours'],[m,'minutes'],[s,'seconds']].map(([v,l]) => <div className="time-box" key={l}><b>{String(v).padStart(2,'0')}</b><span>{l}</span></div>)}</div>
    <button className="primary" onClick={onEnter}>Enter the surprise</button>
  </div></section>;
}

function BirthdayStart({ onStart }) {
  return <section className="screen start-screen"><div className="panel split-panel">
    <div><p className="kicker">open this slowly</p><h2>This is not just a website</h2><p className="warm-text">It is a small corner of the internet I decorated with your memories. Every photo, every note, every tiny heart is here because you matter to me.</p><button onClick={onStart} className="primary">Start</button></div>
    <Sticker src="/uploads/stickers/cat-duo-2.png" className="start-cat" />
  </div></section>;
}

function PhotoSection({ title, subtitle, photos, mode }) {
  return <section className="screen photo-screen">
    <div className="section-head"><p className="kicker">hanging memories</p><h2>{title}</h2><p>{subtitle}</p></div>
    <div className="sticker-strip">{stickers.slice(0,5).map((s,i) => <Sticker key={s} src={s} className="mini-sticker" style={{ animationDelay: `${i*.35}s` }} />)}</div>
    <div className={mode === 'polaroid' ? 'polaroid-wall hanging' : 'us-wall hanging'}>
      {photos.map((src, index) => <figure className="photo-card" key={src} style={{ '--tilt': `${(index % 5 - 2) * 2.6}deg`, animationDelay: `${index * .12}s` }}>
        <span className="pin" /><img src={src} alt="memory" onError={(e) => { e.currentTarget.src = stickers[index % stickers.length]; }} /><figcaption>{polaroidNotes[index % polaroidNotes.length]}</figcaption>
      </figure>)}
    </div>
    {mode === 'polaroid' && <MusicPlayer />}
  </section>;
}

function Letter() {
  const [open, setOpen] = useState(false);
  return <section className="screen letter-screen"><div className="section-head"><p className="kicker">one thing from my heart</p><h2>A letter for you</h2><p>Click the envelope. I made it feel like a secret little note.</p></div>
    <button className={`envelope ${open ? 'opened' : ''}`} onClick={() => setOpen(true)}><span className="seal">♥</span><span className="envelope-label">Open letter</span></button>
    {open && <div className="letter-inline"><button className="modal-close" onClick={() => setOpen(false)}>Close</button><img src="/uploads/letter/letter.png" alt="birthday letter" /></div>}
  </section>;
}

function Reasons() {
  const [flipped, setFlipped] = useState({});
  return <section className="screen reasons-screen"><div className="section-head"><p className="kicker">things I mean</p><h2>Reasons I adore you</h2><p>Tap each card. These are not random lines. These are the things I genuinely feel.</p></div>
    <div className="reason-grid">{reasons.map(([no, title, body]) => <article className={`reason-card ${flipped[no] ? 'flipped' : ''}`} key={no} tabIndex="0" role="button" onClick={() => setFlipped(c => ({...c, [no]: !c[no]}))}>
      <div className="reason-inner"><div className="reason-front"><small>truth {no}</small><h3>{title}</h3><span>tap to read</span></div><div className="reason-back"><p>{body}</p></div></div>
    </article>)}</div>
  </section>;
}

function CakeBuilder() {
  const [layers, setLayers] = useState(0);
  const [candles, setCandles] = useState(false);
  const [blown, setBlown] = useState(false);
  const [sprinkles, setSprinkles] = useState(0);
  const [frosting, setFrosting] = useState('pink');
  const [topper, setTopper] = useState('♡ KUKKU ♡');
  const [drip, setDrip] = useState(false);
  const layerNames = ['bottom-tier','mid-tier','top-tier'];
  const visibleLayers = layerNames.slice(0, layers);
  return <section className="screen cake-screen"><div className="section-head"><p className="kicker">make it with your hands</p><h2>Build Kukku’s Gothic Cake</h2><p>She gets to create the cake herself — add layers, choose the style, decorate it, then make a wish.</p></div>
    <div className="cake-layout simple"><div className="cake-stage panel"><div className={`goth-cake frosting-${frosting} ${drip ? 'with-drip' : ''}`}>
      {candles && layers > 0 && <div className="candle-row">{[0,1,2,3,4].map(i => <span className={blown ? 'blown' : ''} key={i} />)}</div>}
      {layers > 0 && <div className="sprinkle-layer">{Array.from({length: sprinkles}).map((_,i) => <i key={i} style={{ left: `${10 + (i*9)%82}%`, top: `${12 + (i*17)%58}%`, transform:`rotate(${i*24}deg)` }} />)}</div>}
      {visibleLayers.includes('top-tier') && <div className="cake-tier top-tier"><span>{topper}</span></div>}
      {visibleLayers.includes('mid-tier') && <div className="cake-tier mid-tier"><span>{layers >= 3 ? 'happy birthday' : topper}</span></div>}
      {visibleLayers.includes('bottom-tier') && <div className="cake-tier bottom-tier"><span>{layers >= 2 ? 'made with love' : topper}</span></div>}
      {layers === 0 && <div className="empty-cake-note">start with the first layer ♡</div>}
      <div className="cake-plate" />
    </div></div><div className="cake-menu panel"><h3>Cake styling</h3>
      <button onClick={() => setLayers(l => Math.min(3, l + 1))}>Add cake layer</button>
      <button onClick={() => setLayers(l => Math.max(0, l - 1))}>Remove layer</button>
      <button onClick={() => setFrosting(f => f === 'pink' ? 'dark' : f === 'dark' ? 'cream' : 'pink')}>Change frosting style</button>
      <button onClick={() => setDrip(d => !d)}>Add / remove gothic drip</button>
      <button onClick={() => setSprinkles(s => Math.min(40, s + 6))}>Add heart sprinkles</button>
      <button onClick={() => setTopper(t => t === '♡ KUKKU ♡' ? 'MY LITTLE MOON' : t === 'MY LITTLE MOON' ? 'CUTE GOTH GIRL' : '♡ KUKKU ♡')}>Change topper wording</button>
      <button onClick={() => setCandles(true)}>Light candles</button>
      <button onClick={() => setBlown(true)}>Blow candles</button>
      <button onClick={() => { setLayers(0); setCandles(false); setBlown(false); setSprinkles(0); setFrosting('pink'); setTopper('♡ KUKKU ♡'); setDrip(false); }}>Start again</button>
    </div></div>
  </section>;
}

function Messages() {
  const messages = ['my comfort person','my favourite chaos','my safest memory','my soft corner','my forever bestie','my pretty little moon','my school-day blessing','my warmest thought','my pookie'];
  return <section className="screen ending-screen"><div className="section-head"><p className="kicker">last tiny notes</p><h2>Before you go</h2><p>I hope this made you smile, because you have made me smile more times than you know.</p></div><div className="message-cloud">{messages.map(m => <span key={m}>{m}</span>)}</div><Sticker src="/uploads/stickers/cat-wave.png" className="bye-cat" /><div className="panel final-panel"><h2>Love you always</h2><p>Thank you for being part of my life from school days to now. You are not just a memory to me — you are one of the sweetest parts of my story.</p></div></section>;
}

export default function Page() {
  const [step, setStep] = useState(0);
  return <main><GothicDecor />{step === 0 && <Countdown onEnter={() => setStep(1)} />}{step === 1 && <BirthdayStart onStart={() => setStep(2)} />}{step >= 2 && <><PhotoSection title="Moments I never want to lose" subtitle="I made them hang like little polaroids, because memories this soft deserve to feel handmade." photos={growingPhotos} mode="polaroid" /><PhotoSection title="Us, in my favourite little frames" subtitle="Every picture feels like a tiny proof that some people are meant to become important." photos={usPhotos} /><Letter /><Reasons /><CakeBuilder /><Messages /></>}</main>;
}
