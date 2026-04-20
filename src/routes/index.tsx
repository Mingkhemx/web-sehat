import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from "react";
import { SymptomOrb } from "@/components/three/SymptomOrb";
import { ArrowRight, Sparkles, ShoppingBag, Stethoscope, User2, FileText, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HealthParticles } from "@/components/HealthParticles";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AuroraMed — Kesehatan Holografik dengan AI 3D" },
      {
        name: "description",
        content:
          "Symptom Orb 3D, marketplace obat, konsul dokter AI, Health Twin, dan resep holografik dalam satu platform.",
      },
      { property: "og:title", content: "AuroraMed — Kesehatan Holografik dengan AI 3D" },
      {
        property: "og:description",
        content: "Pengalaman kesehatan masa depan dengan visualisasi 3D dan AI.",
      },
    ],
  }),
  component: Index,
});

const URGENT_WORDS = ["sesak", "nyeri dada", "pingsan", "demam tinggi", "darah", "kejang"];
const MILD_WORDS = ["pusing", "lelah", "batuk", "pilek", "mual", "sakit kepala"];

function Index() {
  const [symptom, setSymptom] = useState("");

  const intensity = useMemo(() => {
    const s = symptom.toLowerCase();
    if (!s) return 0.25;
    let score = 0.2;
    URGENT_WORDS.forEach((w) => s.includes(w) && (score += 0.35));
    MILD_WORDS.forEach((w) => s.includes(w) && (score += 0.12));
    score += Math.min(s.length / 200, 0.2);
    return Math.min(score, 1);
  }, [symptom]);

  const urgencyLabel =
    intensity < 0.35 ? "Tenang" : intensity < 0.7 ? "Perlu perhatian" : "Segera konsultasi";
  const urgencyColor =
    intensity < 0.35 ? "text-emerald-600" : intensity < 0.7 ? "text-amber-600" : "text-rose-600";

  const [contentIndex, setContentIndex] = useState(0);
  const rotationContent = [
    {
      topTitle: "Pendamping Setia",
      bottomTitle: "Fisik & Mental Anda",
      desc: "Platform ekosistem kesehatan holistik berskala penuh untuk mendampingi setiap keluhan fisik maupun mental Anda secara personal."
    },
    {
      topTitle: "Akses Tanpa Antre:",
      bottomTitle: "Konsultasi Dokter Live",
      desc: "Bertanya langsung ke asisten AI cerdas kami atau mulai sesi darurat dengan Dokter spesialis secara live 24/7."
    },
    {
      topTitle: "Navigasi Medis:",
      bottomTitle: "Cari RS Otomatis",
      desc: "Sistem geolokasi pintar kami akan merespons dan menemukan rumah sakit serta klinik terdekat dari lokasi Anda dalam hitungan detik."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setContentIndex((prev) => (prev + 1) % rotationContent.length);
    }, 8000); // Diperlambat ke 8 detik
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-24 pb-12">
      {/* GLOBAL HEALTH PARTICLES COMPONENT */}
      <HealthParticles />
      {/* HERO SECTION WITH VIDEO BACKGROUND */}
      <section className="relative w-screen left-1/2 right-1/2 -mx-[50vw] -mt-24 flex min-h-screen flex-col items-center justify-center pt-48 pb-24 text-center px-4 overflow-hidden border-b border-white/5 shadow-2xl">
        
        {/* HERO BACKGROUND VIDEO */}
        <div className="absolute inset-0 z-0 bg-slate-950 pointer-events-none overflow-hidden transition-opacity duration-1000">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900/60 to-slate-950/90 z-10" />
          
          <iframe
            title="Full Screen Hero Background"
            className="absolute top-1/2 left-1/2 w-[250vw] h-[250vh] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none"
            src="https://www.youtube.com/embed/OMALT61imN8?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1&playlist=OMALT61imN8&start=30"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy"
          />
          
          {/* Holographic grid overlay */}
          <div className="absolute inset-0 z-10 opacity-[0.05]" 
               style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '60px 60px' }} />
          {/* Bottom fade out */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-[#020617] opacity-100 z-20" />
          <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent z-20" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="z-10 flex flex-col items-center max-w-4xl w-full text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
            <Sparkles className="h-3 w-3" />
            Standard of Digital Care v4.0
          </div>
          
          <div className="min-h-[380px] sm:min-h-[320px] w-full flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={contentIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex flex-col items-center w-full"
              >
                <h1 className="font-display text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-white drop-shadow-xl text-center">
                  {rotationContent[contentIndex].topTitle} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white filter drop-shadow-[0_0_20px_rgba(56,189,248,0.4)] block mt-2 sm:mt-4 pb-2 leading-[1.2]">
                    {rotationContent[contentIndex].bottomTitle}
                  </span>
                </h1>
                
                <p className="mt-8 sm:mt-10 max-w-3xl text-lg sm:text-xl text-gray-300 font-light leading-relaxed drop-shadow-md text-center px-4">
                  {rotationContent[contentIndex].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full">
            <Link
              to="/twin"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white px-10 py-4.5 text-sm font-bold shadow-xl shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
            >
              Mulai Transformasi <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/konsul"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-4.5 text-sm font-bold backdrop-blur-md transition-all hover:scale-105 active:scale-95"
            >
              Konsultasi AI
            </Link>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-center gap-12 border-t border-white/10 pt-10">
            {[
              ["24/7", "AI Expert Care"],
              ["1 Jam", "Express Pharmacy"],
              ["100%", "Secure Digital Records"],
            ].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-2xl font-bold text-white font-display mb-1">{v}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-blue-400/60 font-bold">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </section>

      {/* FEATURE GRID */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
            Ekosistem Kesehatan Smart
          </div>
          <h2 className="font-display text-4xl font-bold sm:text-5xl text-white tracking-tight">
            Empat pilar <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AuroraMed</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-lg">
            Semua kebutuhan kesehatan kamu terintegrasi dalam satu portal holografik bertenaga AI.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            to="/marketplace"
            icon={<ShoppingBag className="h-5 w-5" />}
            title="Apotek Digital"
            desc="Obat resmi BPOM, pengiriman ekspres 1 jam ke lokasi Anda."
            tag="Farmasi"
          />
          <FeatureCard
            to="/konsul"
            icon={<Stethoscope className="h-5 w-5" />}
            title="Dokter AI 24/7"
            desc="Diagnosis awal & konsultasi instan dengan AI medis tercanggih."
            tag="Virtual Care"
          />
          <FeatureCard
            to="/twin"
            icon={<User2 className="h-5 w-5" />}
            title="Health Twin 3D"
            desc="Visualisasi organ tubuh real-time berdasarkan data biometrik Anda."
            tag="Biometrik"
            highlight
          />
          <FeatureCard
            to="/resep"
            icon={<FileText className="h-5 w-5" />}
            title="Resep Holografik"
            desc="Manajemen resep digital dengan visualisasi struktur molekul."
            tag="Digital Health"
            highlight
          />
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto glass-strong rounded-[3rem] p-12 border border-blue-500/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-md">
              <h2 className="font-display text-3xl font-bold text-white mb-4">Dipercayai oleh Jaringan Medis Terkemuka</h2>
              <p className="text-slate-400">Kami bekerja sama dengan rumah sakit dan laboratorium terbaik untuk memastikan akurasi diagnosis Anda.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 p-4">
              {["GlobalHealth", "BioLab", "MedCore", "ApexCare", "VitaLife", "SafeMed"].map(name => (
                <div key={name} className="flex items-center justify-center grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
                  <span className="font-display font-bold text-xl text-white italic tracking-tighter">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="glass-strong rounded-3xl px-6 py-10 sm:px-12 mx-4 border border-foreground/5 shadow-xl">
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {[
            ["120K+", "Pengguna aktif"],
            ["350+", "Dokter spesialis"],
            ["1 jam", "Pengiriman obat"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">{k}</div>
              <div className="mt-2 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  to,
  icon,
  title,
  desc,
  tag,
  highlight,
}: {
  to: "/marketplace" | "/konsul" | "/twin" | "/resep";
  icon: React.ReactNode;
  title: string;
  desc: string;
  tag: string;
  highlight?: boolean;
}) {
  return (
    <Link
      to={to}
      className="group glass relative overflow-hidden rounded-2xl p-5 transition-all hover:scale-[1.02] hover:shadow-elevated"
    >
      {highlight && (
        <div className="absolute right-3 top-3 rounded-full bg-gradient-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          New
        </div>
      )}
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
        {icon}
      </div>
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {tag}
      </div>
      <h3 className="mt-1 font-display text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        Jelajahi <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
