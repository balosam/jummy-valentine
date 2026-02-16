import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Lock, Sparkles, ArrowDown, Camera, Music2 } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

import PasswordGate from "./components/PasswordGate";
import FloatingHearts from "./components/FloatingHearts";
import RevealCard from "./components/RevealCard";
import Section from "./components/Section";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [unlocked, setUnlocked] = useState(false);
  const audioRef = useRef(null);


  useEffect(() => {
  if (!audioRef.current) return;
  audioRef.current.volume = 0.55;
}, []);


  useEffect(() => {
  document.title = "Jummy 💗";
}, []);

useEffect(() => {
  const ids = ["home", "letter", "reasons", "jokes", "gallery", "open-when", "final"];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    { threshold: 0.35 }
  );

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, []);


  // ✅ Public assets (NO import issues)
  const images = useMemo(
    () => [
      "/images/jummy-1.jpg",
      "/images/jummy-2.jpg",
      "/images/jummy-3.jpg",
      "/images/shadows.jpg",
    ],
    []
  );

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <PasswordGate onUnlock={() => setUnlocked(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Soft floating hearts */}
      <FloatingHearts />

      {/* Music */}
      <MusicToggle src="/audio/valentine.mp3" />

      {/* Top Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-3xl opacity-20 bg-pink-500" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black/70 backdrop-blur border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="text-pink-400" size={18} />
            <p className="text-sm text-white/70">
             To my Valentine, <span className="text-pink-300">Jummy</span> 💗
             <span className="ml-3 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                {activeSection === "home" && "Home"}
                {activeSection === "letter" && "Love Letter"}
                {activeSection === "reasons" && "Reasons"}
                {activeSection === "jokes" && "Inside Jokes"}
                {activeSection === "gallery" && "Gallery"}
                {activeSection === "open-when" && "Open When…"}
                {activeSection === "final" && "Final"}
              </span>
            </p>

          </div>

          <div className="hidden sm:flex items-center gap-4 text-sm text-white/70">
            <a href="#letter" className="hover:text-white transition">
              Letter
            </a>
            <a href="#reasons" className="hover:text-white transition">
              Reasons
            </a>
            <a href="#gallery" className="hover:text-white transition">
              Photos
            </a>
            <a href="#openwhen" className="hover:text-white transition">
              Open When
            </a>
          </div>
        </div>
      </header>


      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 pt-14 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-white/70 text-sm flex justify-center items-center gap-2">
            <Sparkles size={16} className="text-pink-400" />
            December 2nd, 2025 — the day you became my girlfriend 🥹
          </p>

          <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold leading-tight">
            Happy Valentine’s Day,{" "}
            <span className="text-pink-400">Aishah</span> 💗
          </h1>

          <p className="mt-5 text-white/70 max-w-2xl mx-auto text-base sm:text-lg">
            This isn’t just a website… it’s my heart in a place you can open
            anytime you miss me 😌
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <a
              href="#letter"
              className="px-5 py-3 rounded-2xl bg-pink-500 text-black font-semibold hover:scale-[1.02] transition shadow-lg shadow-pink-500/20"
            >
              Read the letter 💌
            </a>

            <a
              href="#openwhen"
              className="px-5 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
            >
              Open when… 🥺
            </a>
          </div>

          <div className="mt-10 flex justify-center text-white/50">
            <ArrowDown className="animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* LETTER */}
      <Section id="letter" title="A letter for you, Jummy 💌" icon={<Heart />}>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 leading-relaxed text-white/85">
          <p className="text-lg sm:text-xl font-semibold text-white">
            My sweet Jummy,
          </p>

          <p className="mt-4">
            Today is Valentine’s Day… and I wanted to do something different.
            Something that feels like <span className="text-pink-400">us</span>.
            Not just flowers or gifts, but something that stays with you…
            something you can open whenever you want and feel loved.
          </p>

          <p className="mt-4">
            I’m so proud of you — the way you keep pushing even when you’re
            tired, overwhelmed, or close to giving up. You’ve shown me what real
            strength looks like, and I admire you more than I can explain.
          </p>

          <p className="mt-4">
            Since the day you accepted me on{" "}
            <span className="text-pink-400 font-semibold">
              December 2nd, 2025
            </span>
            , you’ve been my peace… my favorite person… my safe place.
          </p>

          <p className="mt-4">
            And yes… I know I’ve had moments where my consistency wasn’t perfect.
            But I want you to know something:
          </p>

          <p className="mt-4 text-white font-semibold">
            “I’m learning how to love you the way you deserve… consistently.”
          </p>

          <p className="mt-4">
            I’m not perfect, but I’m serious about you. I’m serious about us.
            I’m serious about making you feel loved, protected, valued, and
            chosen — every single time.
          </p>

          <p className="mt-4">
            Also… just so you know… you said you’d put me on probation 🤧
            I’m still waiting for my probation officer to tell me my punishment 😌
          </p>

          <p className="mt-6">
            I love you deeply, Aishah. Happy Valentine’s Day, my baby 💗
          </p>

          <p className="mt-6 text-white/90 font-semibold">
            — Your boyfriend, Abd’samad 😌💗
          </p>
        </div>
      </Section>

      {/* REASONS */}
      <Section id="reasons" title="12 reasons I love you 🥹" icon={<Sparkles />}>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            "Because you’re strong — even when you don’t feel like you are.",
            "Because you’re intelligent and you take your future seriously.",
            "Because you have a soft heart under those high walls 😌",
            "Because you’re kind… even when you pretend you’re not 😂",
            "Because you inspire me to become better as a man.",
            "Because you’re beautiful in a way that feels peaceful, not noisy.",
            "Because you’re loyal, and you value real love.",
            "Because you make me feel proud to call you mine.",
            "Because you don’t give up — even when life overwhelms you.",
            "Because you’re my best friend in the sweetest way.",
            "Because your smile can reset my whole mood instantly.",
            "Because you’re you… and that alone is enough 💗",
          ].map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.03 }}
              className="rounded-3xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition"
            >
              <p className="text-white/90">{text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* INSIDE JOKES */}
      <Section id="jokes" title="Our little inside jokes 😂" icon={<Lock />}>
        <div className="grid md:grid-cols-2 gap-4">
          <RevealCard
            title="Probation Officer 🤧"
            text="You said you’ll put me on probation… so I’m just here behaving like a good boyfriend 😌"
          />
          <RevealCard
            title="Gentle Punishment 😭"
            text="You said you’re kind but you’ll try to be gentle with me… I still don’t know what that means but I like it 👀"
          />
          <RevealCard
            title="Anniversary Wahala 😭"
            text="I thought it was tomorrow 😭 I didn’t forget you… I just miscalculated like a confused programmer 😭"
          />
          <RevealCard
            title="Consistency 😌"
            text="If loving you consistently was a course… I’m enrolled and I’m not dropping out 💗"
          />
        </div>
      </Section>

      {/* GALLERY */}
      <Section id="gallery" title="Our moments 📸" icon={<Camera />}>
        <p className="text-white/70 mb-5">
          Your pictures belong here… because you’re literally my favorite view 😌💗
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl overflow-hidden border border-white/10 bg-white/5"
            >
              <img
                src={src}
                alt={`Jummy photo ${idx + 1}`}
                className="w-full h-[320px] object-cover hover:scale-[1.02] transition duration-500"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-white/60 text-sm">
          (That shadow picture is one of my favorites 🥹)
        </p>
      </Section>

      {/* OPEN WHEN */}
      <Section
        id="openwhen"
        title="Open when you need me 🥺"
        icon={<Music2 />}
      >
        <div className="grid md:grid-cols-3 gap-4">
          <RevealCard
            title="Open when you miss me 💗"
            text="Close your eyes and imagine me hugging you tight. I’m yours. I’m here. I’m not going anywhere 😌"
          />
          <RevealCard
            title="Open when you’re overwhelmed 🥺"
            text="Breathe baby… you’ve survived 100% of your hard days. I believe in you so much. I’m proud of you."
          />
          <RevealCard
            title="Open when you need reassurance 😌"
            text="I choose you, Jummy. Every time. You’re not a maybe to me. You’re my girl 💗"
          />
        </div>

        <div className="mt-6 bg-white/5 border border-white/10 rounded-3xl p-6">
          <p className="text-white/80">
            PS: If you ever feel like life is too much…
            <span className="text-pink-400 font-semibold">
              {" "}
              I’m your safe place too.
            </span>
          </p>
        </div>
      </Section>
      

      {/* FOOTER */}
      <footer className="max-w-5xl mx-auto px-4 pb-12 pt-10 text-center text-white/50">
        <p>
          Made with love, code, and a little bit of obsession 😌💗
        </p>
        <p className="mt-2 text-sm">
          © {new Date().getFullYear()} — Abd’samad × Jumoke
        </p>
      </footer>
      <Analytics />
    </div>
  );
}
