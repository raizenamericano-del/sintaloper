"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// ===== DATA =====
const photos = [
  { src: "/photos/IMG-20260311-WA0001.jpg", caption: "Momen indah kita 💕", date: "Maret 2026" },
  { src: "/photos/IMG-20260602-WA0041.jpg", caption: "Senyum terindahku 😍", date: "Juni 2026" },
  { src: "/photos/IMG-20260613-WA0014.jpg", caption: "Bersama selalu 🥰", date: "Juni 2026" },
  { src: "/photos/IMG-20260701-WA0019.jpg", caption: "Cinta kita 💖", date: "Juli 2026" },
  { src: "/photos/IMG-20260702-WA0016.jpg", caption: "Kangen kamu 💌", date: "Juli 2026" },
  { src: "/photos/IMG-20260706-WA0012.jpg", caption: "My everything 💗", date: "Juli 2026" },
  { src: "/photos/IMG-20260709-WA0014.jpg", caption: "Sayang kamu 💞", date: "Juli 2026" },
  { src: "/photos/IMG-20260709-WA0018.jpg", caption: "Kenangan terindah 💓", date: "Juli 2026" },
  { src: "/photos/IMG-20260714-WA0006.jpg", caption: "You & Me 💘", date: "Juli 2026" },
  { src: "/photos/IMG-20260719-WA0014.jpg", caption: "Cinta sejati 💝", date: "Juli 2026" },
  { src: "/photos/VEGA_1776826298373.jpg", caption: "Dunia kita 💞", date: "Special" },
  { src: "/photos/image-128.jpg", caption: "My princess 👑", date: "Selamanya" },
  { src: "/photos/image-69.jpg", caption: "Bahagia bersamamu 💕", date: "Selamanya" },
  { src: "/photos/image-83.jpg", caption: "Love of my life 💖", date: "Selamanya" },
];

const loveMessages = [
  "Kamu adalah alasan aku tersenyum setiap hari ☀️",
  "Bersamamu, dunia terasa lebih indah 🌈",
  "Aku bersyukur memilikimu dalam hidupku 🙏",
  "Setiap hari bersamamu adalah hari terbaikku 💕",
  "Kamu bukan hanya kekasih, tapi sahabat terbaikku 👫",
  "Cintaku padamu tidak akan pernah pudar 💖",
  "Kamu adalah rumah bagiku 🏠",
  "Terima kasih sudah selalu ada untukku 🤗",
  "Aku mencintaimu lebih dari kata-kata bisa ungkapkan 💗",
  "Kamu adalah jawaban dari setiap doaku 🌟",
];

const quizQuestions = [
  { q: "Kapan pertama kali Rifki bilang 'Aku Cinta Kamu'?", options: ["Pas kencan pertama", "Pas telpon malam", "Pas chat WhatsApp", "Semua benar 😆"], answer: 3 },
  { q: "Apa yang Rifki paling suka dari Sinta?", options: ["Senyumnya", "Semuanya!", "Kebaikan hatinya", "Cara dia ketawa"], answer: 1 },
  { q: "Siapa yang lebih sering kangen?", options: ["Rifki", "Sinta", "Sama-sama!", "Gak ada yang ngaku 😂"], answer: 0 },
  { q: "Makanan kencan kalian?", options: ["Sate", "Mie Ayam", "Apa aja yang penting sama-sama", "Semua 😋"], answer: 2 },
];

const reasons = [
  { emoji: "😊", title: "Senyummu", desc: "Senyummu adalah matahari di hari-hariku yang mendung", color: "from-yellow-100 to-pink-100" },
  { emoji: "🤗", title: "Pelukanmu", desc: "Pelukanmu adalah tempat paling aman dan nyaman di dunia", color: "from-pink-100 to-rose-100" },
  { emoji: "💪", title: "Kekuatanmu", desc: "Kamu selalu kuat menghadapi apapun, dan itu menginspirasiku", color: "from-purple-100 to-pink-100" },
  { emoji: "🥰", title: "Kebaikanmu", desc: "Hatimu sebaik emas, dan aku bersyukur bisa merasakannya", color: "from-rose-100 to-orange-100" },
  { emoji: "😂", title: "Tawamu", desc: "Tawamu adalah melodi terindah yang pernah aku dengar", color: "from-pink-100 to-yellow-100" },
  { emoji: "💖", title: "Cintamu", desc: "Cintamu membuatku merasa jadi orang paling beruntung di dunia", color: "from-red-100 to-pink-100" },
  { emoji: "🌟", title: "Kamu", desc: "Kamu adalah alasan terindah kenapa aku percaya pada cinta", color: "from-yellow-100 to-purple-100" },
  { emoji: "♾️", title: "Selamanya", desc: "Aku mau bersamamu bukan hanya sekarang, tapi selamanya", color: "from-pink-100 to-blue-100" },
];

const promises = [
  { icon: "🛡️", promise: "Aku akan selalu melindungimu dan menjagamu" },
  { icon: "👂", promise: "Aku akan selalu mendengarkanmu, bahkan saat kamu hanya ingin diam" },
  { icon: "🫂", promise: "Aku akan selalu memelukmu saat dunia terasa terlalu berat" },
  { icon: "😄", promise: "Aku akan berusaha bikin kamu tersenyum setiap hari" },
  { icon: "🤝", promise: "Aku akan selalu jadi partner terbaikmu dalam segala hal" },
  { icon: "💕", promise: "Aku akan mencintaimu tanpa syarat, hari ini, besok, dan selamanya" },
];

// ===== SPARKLE TRAIL COMPONENT =====
function SparkleTrail() {
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const id = idRef.current++;
      setSparkles(prev => [...prev.slice(-12), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setSparkles(prev => prev.filter(s => s.id !== id)), 800);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {sparkles.map((s, i) => (
        <div
          key={s.id}
          className="sparkle-trail"
          style={{ left: s.x - 6, top: s.y - 6, fontSize: `${8 + i * 0.5}px` }}
        >
          ✨
        </div>
      ))}
    </>
  );
}

// ===== FIREFLIES COMPONENT =====
function Fireflies() {
  const flies = Array.from({ length: 20 }, (_, i) => ({
    id: i, left: Math.random() * 100, top: Math.random() * 100,
    delay: Math.random() * 4, duration: 3 + Math.random() * 3,
  }));
  return (
    <>
      {flies.map(f => (
        <div key={f.id} className="firefly" style={{
          left: `${f.left}%`, top: `${f.top}%`,
          animationDelay: `${f.delay}s`, animationDuration: `${f.duration}s`,
        }} />
      ))}
    </>
  );
}

// ===== CONFETTI COMPONENT =====
function Confetti({ active }: { active: boolean }) {
  const [pieces, setPieces] = useState<{ id: number; x: number; color: string; delay: number }[]>([]);

  useEffect(() => {
    if (active) {
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i, x: Math.random() * 100,
        color: ["#ff6b9d", "#ffd700", "#ff85a2", "#e91e8c", "#ff4f7b", "#ffb6c1", "#ff69b4"][i % 7],
        delay: Math.random() * 0.5,
      }));
      setPieces(newPieces);
      setTimeout(() => setPieces([]), 3000);
    }
  }, [active]);

  return (
    <>
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: `${p.x}%`, top: "-10px",
          width: "8px", height: "8px",
          background: p.color, borderRadius: Math.random() > 0.5 ? "50%" : "0",
          animationDelay: `${p.delay}s`,
        }} />
      ))}
    </>
  );
}

// ===== MAIN PAGE =====
export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [clickHearts, setClickHearts] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);
  const [kissCount, setKissCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [quizStep, setQuizStep] = useState(-1);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState<(boolean | number)[]>([]);
  const [loveMeter, setLoveMeter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [petals, setPetals] = useState<{ id: number; left: number; delay: number; duration: number }[]>([]);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const heartIdRef = useRef(0);
  const { scrollYProgress } = useScroll();

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection observer for sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("section[id]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Audio
  useEffect(() => {
    audioRef.current = new Audio("https://cdn.pixabay.com/audio/2024/11/01/audio_071ef1b310.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
    return () => { if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; } };
  }, []);

  // Petals
  useEffect(() => {
    setPetals(Array.from({ length: 15 }, (_, i) => ({
      id: i, left: Math.random() * 100, delay: Math.random() * 10, duration: 8 + Math.random() * 8,
    })));
  }, []);

  // Rotate messages
  useEffect(() => {
    const interval = setInterval(() => setCurrentMessage(prev => (prev + 1) % loveMessages.length), 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-hide intro
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  // Love meter auto-fill
  useEffect(() => {
    const timer = setInterval(() => {
      setLoveMeter(prev => {
        if (prev >= 100) return 100;
        return prev + 0.5;
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Toggle music
  const toggleMusic = useCallback(async () => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.pause(); }
    else {
      try { await audioRef.current.play(); }
      catch {
        audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
        audioRef.current.loop = true; audioRef.current.volume = 0.3;
        try { await audioRef.current.play(); } catch {}
      }
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  // Click heart
  const handleClick = useCallback((e: React.MouseEvent) => {
    const id = heartIdRef.current++;
    const emojis = ["💕", "💖", "💗", "💝", "❤️", "💘", "💓", "💞", "🩷", "🥰", "✨", "🌸", "💋"];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    setClickHearts(prev => [...prev, { id, x: e.clientX, y: e.clientY, emoji }]);
    setTimeout(() => setClickHearts(prev => prev.filter(h => h.id !== id)), 1000);
  }, []);

  // Kiss handler
  const handleKiss = useCallback(() => {
    setKissCount(prev => prev + 1);
    if (kissCount > 0 && (kissCount + 1) % 10 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [kissCount]);

  // Quiz handler
  const handleQuizAnswer = useCallback((qIndex: number, optIndex: number) => {
    if (quizAnswered[qIndex] !== undefined) return;
    const newAnswered = [...quizAnswered];
    newAnswered[qIndex] = optIndex;
    setQuizAnswered(newAnswered);
    if (optIndex === quizQuestions[qIndex].answer) {
      setQuizScore(prev => prev + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  }, [quizAnswered]);

  // Floating hearts
  const floatingHearts = Array.from({ length: 15 }, (_, i) => ({
    id: i, left: Math.random() * 100, size: 15 + Math.random() * 25,
    duration: 8 + Math.random() * 12, delay: Math.random() * 15,
    emoji: ["💕", "💖", "💗", "💝", "❤️", "💘", "💓", "💞", "🩷", "🥰", "✨", "🌸", "🦋", "💫", "🌹"][i],
  }));

  const parallaxY1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const parallaxY2 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <main onClick={handleClick} className="relative min-h-screen overflow-hidden">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Sparkle Cursor Trail */}
      <SparkleTrail />

      {/* Confetti */}
      <Confetti active={showConfetti} />

      {/* Floating Hearts */}
      {floatingHearts.map(h => (
        <div key={h.id} className="floating-heart" style={{
          left: `${h.left}%`, fontSize: `${h.size}px`,
          animationDuration: `${h.duration}s`, animationDelay: `${h.delay}s`,
        }}>
          {h.emoji}
        </div>
      ))}

      {/* Petals */}
      {petals.map(p => (
        <div key={p.id} className="petal" style={{
          left: `${p.left}%`, animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`, fontSize: "1.2rem",
        }}>🌸</div>
      ))}

      {/* Click Hearts */}
      {clickHearts.map(h => (
        <div key={h.id} className="click-heart" style={{ left: h.x, top: h.y }}>{h.emoji}</div>
      ))}

      {/* ===== INTRO ===== */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 1.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-pink-300 via-rose-400 to-pink-500"
          >
            <div className="text-center">
              <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1.5, delay: 0.3 }} className="text-8xl mb-6 heartbeat">
                💝
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }} className="text-5xl md:text-8xl font-bold text-white mb-4"
                style={{ fontFamily: "'Great Vibes', cursive" }}>
                Rifki & Sinta
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }} className="text-xl md:text-2xl text-white/80 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                A Love Story Written in the Stars
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }} className="text-lg text-white/60 italic">
                ✨ Klik di mana saja untuk mendapatkan hati ✨
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }} className="mt-8">
                <button onClick={(e) => { e.stopPropagation(); setShowIntro(false); }}
                  className="px-10 py-4 bg-white/20 backdrop-blur-md text-white rounded-full border-2 border-white/40 hover:bg-white/30 hover:scale-105 transition-all duration-300 text-lg font-medium shadow-lg">
                  💌 Buka Surat Cinta
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== HERO ===== */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-100 to-pink-50 py-20 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-100/20 rounded-full blur-3xl" />
          <Fireflies />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }} className="mb-8">
            <motion.span className="text-7xl md:text-9xl inline-block" animate={{
              scale: [1, 1.2, 1, 1.2, 1], rotate: [0, 5, -5, 5, 0],
            }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}>
              💝
            </motion.span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold mb-6 text-shimmer"
            style={{ fontFamily: "'Great Vibes', cursive" }}>
            Rifki & Sinta
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }} className="mb-8">
            <p className="text-xl md:text-2xl text-pink-600 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Maulana Rifki Fadhilla ❤️ Sinta Nuriya
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="w-16 h-[2px] bg-gradient-to-r from-transparent to-pink-400" />
              <motion.span className="text-pink-400 text-2xl" animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>∞</motion.span>
              <span className="w-16 h-[2px] bg-gradient-to-l from-transparent to-pink-400" />
            </div>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }} className="text-lg md:text-xl text-pink-500/80 italic mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            &ldquo;Dari semua cerita di dunia, cerita kita yang paling aku suka&rdquo;
          </motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.5, type: "spring" }} className="inline-block mb-8">
            <div className="px-6 py-3 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full shadow-lg shadow-pink-300/50 text-lg font-semibold">
              🌹 National Girlfriend Day 🌹
            </div>
          </motion.div>

          {/* Love Meter */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }} className="max-w-md mx-auto mt-8">
            <p className="text-pink-500 text-sm mb-2">Love Meter 💕</p>
            <div className="w-full h-4 bg-pink-100 rounded-full overflow-hidden shadow-inner">
              <motion.div className="love-meter-fill h-full rounded-full"
                initial={{ width: 0 }} animate={{ width: `${loveMeter}%` }}
                transition={{ duration: 0.5 }} />
            </div>
            <p className="text-pink-600 font-bold mt-1" style={{ fontFamily: "'Dancing Script', cursive" }}>
              {loveMeter >= 100 ? "💖 OVER 9000% 💖" : `${Math.floor(loveMeter)}% In Love!`}
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }}
            className="mt-16 text-pink-400">
            <p className="text-sm mb-2">Scroll ke bawah ya Sayang 💕</p>
            <span className="text-2xl">↓</span>
          </motion.div>
        </div>
      </section>

      {/* ===== LOVE MESSAGE TICKER ===== */}
      <section className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 py-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={currentMessage} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
            className="text-center text-white text-lg md:text-xl font-medium px-4">
            {loveMessages[currentMessage]}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ===== PHOTO GALLERY ===== */}
      <section id="gallery" className="py-20 px-4 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Kenangan Kita 💕
            </h2>
            <p className="text-pink-400 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Setiap foto menyimpan seribu cerita cinta kita
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {photos.map((photo, index) => (
              <motion.div key={index}
                initial={{ opacity: 0, y: 50, rotateY: 30 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ scale: 1.08, rotateZ: -1, y: -5 }}
                className="photo-card group relative rounded-2xl overflow-hidden shadow-lg bg-white aspect-[3/4]"
                onClick={(e) => { e.stopPropagation(); setLightbox(index); }}>
                <div className="relative w-full h-full">
                  <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                    <p className="text-white text-sm font-medium">{photo.caption}</p>
                    <p className="text-white/70 text-xs">{photo.date}</p>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.span className="text-2xl" animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}>❤️</motion.span>
                  </div>
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                </div>
                <div className="absolute inset-0 rounded-2xl border-2 border-pink-200/50 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ENVELOPE / LOVE LETTER ===== */}
      <section id="letter" className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50 relative overflow-hidden">
        <div className="absolute inset-0"><Fireflies /></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Surat Untukmu 💌
            </h2>
            <p className="text-pink-400 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Klik amplop untuk membuka surat cinta
            </p>
          </motion.div>

          {/* Envelope */}
          {!envelopeOpen && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="flex justify-center mb-8">
              <motion.div onClick={(e) => { e.stopPropagation(); setEnvelopeOpen(true); }}
                whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }}
                className="cursor-pointer relative">
                <div className="w-64 h-44 bg-gradient-to-b from-pink-200 to-pink-300 rounded-lg shadow-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-pink-400 to-pink-300"
                    style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }} />
                  <motion.div className="text-6xl z-10" animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}>💌</motion.div>
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <p className="text-pink-600 text-sm font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>
                      Untuk Sinta Nuriya
                    </p>
                  </div>
                  {/* Wax seal */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs shadow-lg">
                    ❤️
                  </div>
                </div>
                <motion.p className="text-center text-pink-400 text-sm mt-4"
                  animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>
                  ✨ Klik untuk membuka ✨
                </motion.p>
              </motion.div>
            </motion.div>
          )}

          {/* Letter content */}
          <AnimatePresence>
            {envelopeOpen && (
              <motion.div initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", delay: 0.3 }}
                className="love-letter rounded-3xl p-8 md:p-12 shadow-2xl glow-border">
                <div className="text-center mb-6">
                  <motion.span className="text-5xl inline-block" animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}>🌹</motion.span>
                </div>
                <div className="space-y-6 text-pink-700 leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <motion.p className="text-2xl font-bold text-pink-600"
                    style={{ fontFamily: "'Great Vibes', cursive" }}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}>
                    Untuk Sinta Nuriya sayangku,
                  </motion.p>
                  {[
                    `Hai Sayang... 💕 Aku mau bilang, terima kasih sudah selalu ada di hidupku. Kamu tahu nggak, setiap hari bersamamu itu terasa seperti hadiah paling indah yang pernah aku terima. Senyummu, tawamu, bahkan pelukanmu — semua itu jadi obat buat hari-hariku yang kadang berat.`,
                    `Aku juga mau minta maaf... 🥺 Maaf kalau aku sering bikin kamu kesal, maaf kalau aku belum selalu bisa jadi yang terbaik, maaf kalau kadang aku egois dan nggak ngejelasin semuanya dengan baik. Maaf kalau aku pernah bikin kamu sedih, bikin kamu nangis, atau bikin kamu merasa nggak dihargai.`,
                    `Percayalah, aku nggak pernah mau menyakitiimu. Kamu terlalu berharga buatku. Setiap kali aku melihatmu, aku selalu bersyukur — apa yang aku lakukan sampai mendapatkan ceweee sebaik ini? 😍`,
                    `Aku berjanji akan terus berusaha jadi yang lebih baik, buat kamu, buat kita. Aku akan jadi tempatmu pulang, jadi pelukan ter nyamanmu, jadi orang yang selalu ada di sampingmu — di saat suka maupun duka. 🤝💕`,
                  ].map((text, i) => (
                    <motion.p key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + i * 0.3 }}>
                      {text}
                    </motion.p>
                  ))}
                  <motion.p className="text-xl font-bold text-pink-600 mt-8"
                    style={{ fontFamily: "'Great Vibes', cursive" }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
                    I love you more than words can say, Sinta Nuriya 💖
                  </motion.p>
                  <motion.p className="text-pink-500 text-right mt-8"
                    style={{ fontFamily: "'Great Vibes', cursive" }}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.3 }}>
                    Dengan segenap cinta, 💕<br />
                    <span className="text-2xl">Maulana Rifki Fadhilla</span>
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ===== REASONS I LOVE YOU ===== */}
      <section id="reasons" className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Alasan Aku Mencintaimu 💗
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, y: -8, rotateZ: -1 }}
                whileTap={{ scale: 0.98 }}
                className={`bg-gradient-to-br ${reason.color} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-pink-100`}>
                <div className="flex items-start gap-4">
                  <motion.span className="text-4xl" whileHover={{ scale: 1.3, rotate: 15 }}
                    transition={{ type: "spring" }}>{reason.emoji}</motion.span>
                  <div>
                    <h3 className="text-xl font-bold text-pink-600 mb-1"
                      style={{ fontFamily: "'Great Vibes', cursive" }}>
                      {reason.title}
                    </h3>
                    <p className="text-pink-500/80 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROMISES ===== */}
      <section id="promises" className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-100">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Janjiku Untukmu 🤝
            </h2>
          </motion.div>

          <div className="space-y-4">
            {promises.map((item, index) => (
              <motion.div key={index}
                initial={{ opacity: 0, x: -60, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12, type: "spring" }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-5 shadow-md border border-pink-100 hover:shadow-xl transition-all duration-300">
                <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 20 }}
                  transition={{ type: "spring" }}>{item.icon}</motion.span>
                <p className="text-pink-700 font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.promise}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== KISS COUNTER ===== */}
      <section id="kiss" className="py-20 px-4 bg-gradient-to-b from-rose-100 to-pink-50 relative overflow-hidden">
        <div className="max-w-lg mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-8">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Kiss Counter 💋
            </h2>
            <p className="text-pink-400 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Klik tombol untuk kirim ciuman!
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <motion.button
              onClick={(e) => { e.stopPropagation(); handleKiss(); }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.85 }}
              className="kiss-btn w-36 h-36 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white text-6xl shadow-2xl shadow-pink-300/50 mx-auto flex items-center justify-center mb-6">
              💋
            </motion.button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <p className="text-3xl font-bold text-pink-600" style={{ fontFamily: "'Great Vibes', cursive" }}>
              {kissCount} Ciuman!
            </p>
            <p className="text-pink-400 text-sm mt-2">
              {kissCount === 0 ? "Klik tombol di atas! 😘" :
               kissCount < 10 ? "Makin banyak makin romantis! 💕" :
               kissCount < 50 ? "Wah romantis banget! 😍" :
               kissCount < 100 ? "Cinta tak terbatas! 💖" :
               "KAMU DUA Paling ROMANTIS! 🔥💕"}
            </p>
            {kissCount > 0 && kissCount % 10 === 0 && (
              <motion.p initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                className="text-pink-500 text-xl mt-2" style={{ fontFamily: "'Great Vibes', cursive" }}>
                🎉 Setiap 10 ciuman = Confetti! 🎉
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== LOVE QUIZ ===== */}
      <section id="quiz" className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Love Quiz 💕
            </h2>
            <p className="text-pink-400 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Seberapa kenal kalian satu sama lain?
            </p>
          </motion.div>

          {quizStep === -1 ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} className="text-center">
              <motion.button onClick={(e) => { e.stopPropagation(); setQuizStep(0); }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all">
                🎮 Mulai Quiz!
              </motion.button>
            </motion.div>
          ) : quizStep < quizQuestions.length ? (
            <motion.div key={quizStep} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.4 }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl border border-pink-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-pink-400 text-sm font-medium">
                    Pertanyaan {quizStep + 1}/{quizQuestions.length}
                  </span>
                  <span className="text-pink-600 font-bold">
                    Skor: {quizScore}/{quizQuestions.length}
                  </span>
                </div>
                <div className="w-full h-2 bg-pink-100 rounded-full mb-6">
                  <div className="h-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-full transition-all duration-500"
                    style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-pink-700 mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {quizQuestions[quizStep].q}
                </h3>
                <div className="space-y-3">
                  {quizQuestions[quizStep].options.map((opt, i) => (
                    <motion.button key={i}
                      onClick={(e) => { e.stopPropagation(); handleQuizAnswer(quizStep, i); }}
                      whileHover={quizAnswered[quizStep] === undefined ? { scale: 1.03, x: 5 } : {}}
                      whileTap={quizAnswered[quizStep] === undefined ? { scale: 0.97 } : {}}
                      className={`quiz-option w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                        quizAnswered[quizStep] === undefined
                          ? "border-pink-200 bg-pink-50 hover:border-pink-400 hover:bg-pink-100"
                          : i === quizQuestions[quizStep].answer
                            ? "correct border-green-400 bg-green-50"
                            : quizAnswered[quizStep] === i
                              ? "wrong border-red-400 bg-red-50"
                              : "border-pink-100 bg-pink-50/50 opacity-50"
                      }`}>
                      <span className="font-medium text-pink-700">{opt}</span>
                    </motion.button>
                  ))}
                </div>
                {quizAnswered[quizStep] !== undefined && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center">
                    <p className="text-lg mb-4">
                      {quizAnswered[quizStep] === quizQuestions[quizStep].answer
                        ? "🎉 Benar! Kalian memang soulmate!" : "😅 Hmm, tapi yang penting saling mencintai!"}
                    </p>
                    <motion.button onClick={(e) => { e.stopPropagation(); setQuizStep(prev => prev + 1); }}
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      className="px-8 py-3 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full font-medium shadow-lg">
                      {quizStep < quizQuestions.length - 1 ? "Lanjut ➡️" : "Lihat Hasil 🏆"}
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", duration: 0.8 }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-pink-100 text-center">
                <motion.span className="text-7xl block mb-4" animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}>🏆</motion.span>
                <h3 className="text-3xl font-bold text-pink-600 mb-4"
                  style={{ fontFamily: "'Great Vibes', cursive" }}>
                  Hasil Quiz!
                </h3>
                <p className="text-5xl font-bold text-shimmer mb-4">
                  {quizScore}/{quizQuestions.length}
                </p>
                <p className="text-pink-500 text-lg mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {quizScore === quizQuestions.length ? "💕 PERFECT! Kalian memang jodoh! 💕" :
                   quizScore >= 2 ? "💖 Kalian saling mengenal dengan baik!" :
                   "🥰 Yang penting saling mencintai!"}
                </p>
                <motion.button onClick={(e) => {
                  e.stopPropagation(); setQuizStep(-1); setQuizScore(0); setQuizAnswered([]);
                }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full font-medium shadow-lg">
                  🔄 Main Lagi
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-20 px-4 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 text-6xl opacity-10">💕</div>
          <div className="absolute bottom-10 right-10 text-6xl opacity-10">💖</div>
          <Fireflies />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Selamanya Bersamamu 💍
            </h2>
            <p className="text-white/80 text-xl mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
              Dan seterusnya... dan seterusnya... ♾️
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { number: "∞", label: "Hari Bersama", emoji: "💕" },
              { number: `${kissCount || "1M+"}`, label: "Ciuman", emoji: "😘" },
              { number: "∞", label: "Pelukan", emoji: "🤗" },
              { number: "1", label: "Cinta Sejati", emoji: "💖" },
            ].map((stat, index) => (
              <motion.div key={index}
                initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="glass rounded-2xl p-6">
                <span className="text-3xl mb-2 block">{stat.emoji}</span>
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.number}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL MESSAGE ===== */}
      <section id="final" className="py-24 px-4 bg-gradient-to-b from-rose-100 to-pink-50 text-center relative overflow-hidden">
        <div className="absolute inset-0"><Fireflies /></div>
        <div className="max-w-2xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 1 }}>
            <motion.span className="text-8xl mb-8 block" animate={{
              scale: [1, 1.2, 1, 1.2, 1], rotate: [0, 5, -5, 5, 0],
            }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}>
              💝
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-6"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Aku Mencintaimu, Sinta 💖
            </h2>
            <p className="text-pink-500 text-xl leading-relaxed mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Kamu adalah hadiah terindah yang pernah aku terima dari Tuhan.
              Aku bersyukur setiap hari karena kamu ada di hidupku.
              Maaf atas segala kekuranganku, dan terima kasih sudah menerima aku apa adanya.
            </p>
            <p className="text-2xl md:text-3xl text-pink-600 font-bold"
              style={{ fontFamily: "'Great Vibes', cursive" }}>
              Selamat Hari National Girlfriend Day, Sayang! 🌹
            </p>
            <p className="text-lg text-pink-400 mt-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              — Dari Rifki yang mencintaimu tanpa batas —
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 py-8 text-center text-white">
        <p className="text-2xl mb-2" style={{ fontFamily: "'Great Vibes', cursive" }}>
          Rifki ❤️ Sinta
        </p>
        <p className="text-sm text-white/60">Made with 💕 | National Girlfriend Day 2026</p>
        <p className="text-xs text-white/40 mt-2">Klik di mana saja untuk mendapatkan hati 💕 | Gerakkan mouse untuk sparkle ✨</p>
      </footer>

      {/* ===== MUSIC BUTTON ===== */}
      <motion.button
        onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
        className={`music-btn ${isPlaying ? "playing" : ""}`}
        title={isPlaying ? "Pause Musik" : "Putar Musik Romantis"}
        whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
        {isPlaying ? "🎵" : "🔇"}
      </motion.button>

      {/* ===== BACK TO TOP ===== */}
      <AnimatePresence>
        {scrollProgress > 20 && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={(e) => { e.stopPropagation(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="fixed bottom-24 right-5 z-[1000] w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full shadow-lg flex items-center justify-center text-xl hover:scale-110 transition-transform"
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            ↑
          </motion.button>
        )}
      </AnimatePresence>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="lightbox-overlay" onClick={(e) => { e.stopPropagation(); setLightbox(null); }}>
            <motion.div initial={{ scale: 0.7, opacity: 0, rotateY: 30 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.7, opacity: 0, rotateY: -30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-5xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <img src={photos[lightbox].src} alt={photos[lightbox].caption}
                className="w-full max-h-[85vh] object-contain rounded-2xl" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
                <p className="text-white text-xl font-medium" style={{ fontFamily: "'Great Vibes', cursive" }}>
                  {photos[lightbox].caption}
                </p>
                <p className="text-white/60 text-sm">{photos[lightbox].date}</p>
              </div>
              <motion.button
                onClick={(e) => { e.stopPropagation(); setLightbox(lightbox > 0 ? lightbox - 1 : photos.length - 1); }}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-all">
                ‹
              </motion.button>
              <motion.button
                onClick={(e) => { e.stopPropagation(); setLightbox(lightbox < photos.length - 1 ? lightbox + 1 : 0); }}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-all">
                ›
              </motion.button>
              <motion.button
                onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
                whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl hover:bg-white/30 transition-all">
                ✕
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
