import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Heart, Wind, Brain, Pizza, Activity, Eye, Layers, ChevronRight, Sparkles, Scan, Move3D, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/twin")({
  head: () => ({
    meta: [
      { title: "Health Twin 3D — AuroraMed" },
      {
        name: "description",
        content: "Avatar 3D digital twin tubuh kamu — pertama di Indonesia. Pantau organ secara real-time.",
      },
      { property: "og:title", content: "Health Twin 3D — AuroraMed" },
      {
        property: "og:description",
        content: "Pantau tubuhmu lewat avatar 3D yang hidup.",
      },
    ],
  }),
  component: TwinPage,
});

type ViewMode = "muscular" | "skeleton";

// Sketchfab model UIDs
const SKETCHFAB_MODELS: Record<ViewMode, { uid: string; name: string }> = {
  muscular: {
    uid: "244061a0323b4d2e9c60d9aba374c937",
    name: "Muscular Anatomy",
  },
  skeleton: {
    uid: "9893488f355d4e13934f0822b8bfe038",
    name: "Skeletal Structure",
  },
};

interface OrganData {
  id: string;
  icon: typeof Heart;
  label: string;
  latinName: string;
  value: string;
  status: string;
  statusType: "optimal" | "warning" | "normal";
  color: string;
  glowColor: string;
  description: string;
  metrics: { label: string; value: string; unit: string }[];
}

const ORGANS: OrganData[] = [
  {
    id: "heart",
    icon: Heart,
    label: "Jantung",
    latinName: "Cor",
    value: "72 BPM",
    status: "Optimal",
    statusType: "optimal",
    color: "text-rose-500",
    glowColor: "rgba(244, 63, 94, 0.6)",
    description: "Detak jantung stabil. Ritme sinus normal terdeteksi. Tidak ada aritmia.",
    metrics: [
      { label: "Heart Rate", value: "72", unit: "BPM" },
      { label: "Blood Pressure", value: "120/80", unit: "mmHg" },
      { label: "Cardiac Output", value: "5.2", unit: "L/min" },
    ],
  },
  {
    id: "lungs",
    icon: Wind,
    label: "Paru-paru",
    latinName: "Pulmo",
    value: "98% SpO₂",
    status: "Sehat",
    statusType: "optimal",
    color: "text-cyan-500",
    glowColor: "rgba(6, 182, 212, 0.6)",
    description: "Kapasitas paru optimal. Saturasi oksigen sangat baik. Tidak ada indikasi gangguan pernapasan.",
    metrics: [
      { label: "SpO₂", value: "98", unit: "%" },
      { label: "Resp. Rate", value: "16", unit: "/min" },
      { label: "Lung Capacity", value: "4.8", unit: "L" },
    ],
  },
  {
    id: "head",
    icon: Brain,
    label: "Otak",
    latinName: "Cerebrum",
    value: "Skor 8.5",
    status: "Fokus baik",
    statusType: "optimal",
    color: "text-violet-500",
    glowColor: "rgba(139, 92, 246, 0.6)",
    description: "Aktivitas kognitif terdeteksi tinggi. Gelombang beta dominan menandakan konsentrasi aktif.",
    metrics: [
      { label: "Focus Score", value: "8.5", unit: "/10" },
      { label: "Stress Level", value: "Low", unit: "" },
      { label: "Sleep Quality", value: "7.8", unit: "/10" },
    ],
  },
  {
    id: "stomach",
    icon: Pizza,
    label: "Lambung",
    latinName: "Gaster",
    value: "pH 2.0",
    status: "Normal",
    statusType: "normal",
    color: "text-amber-500",
    glowColor: "rgba(245, 158, 11, 0.6)",
    description: "Asam lambung dalam batas normal. Proses pencernaan berjalan baik. Tidak ada indikasi maag.",
    metrics: [
      { label: "pH Level", value: "2.0", unit: "" },
      { label: "Motility", value: "Normal", unit: "" },
      { label: "Digestion", value: "Active", unit: "" },
    ],
  },
];

function TwinPage() {
  const [active, setActive] = useState("heart");
  const [viewMode, setViewMode] = useState<ViewMode>("muscular");
  const [scanActive, setScanActive] = useState(false);
  const [heartBeat, setHeartBeat] = useState(72);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const activeOrgan = ORGANS.find((o) => o.id === active)!;
  const currentModel = SKETCHFAB_MODELS[viewMode];

  // Simulate heartbeat variation
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartBeat((prev) => {
        const next = prev + Math.floor(Math.random() * 5) - 2;
        return Math.max(65, Math.min(82, next));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Reset iframe loaded state on view mode change
  useEffect(() => {
    setIframeLoaded(false);
  }, [viewMode]);

  // Scan animation
  const triggerScan = () => {
    setScanActive(true);
    setTimeout(() => setScanActive(false), 3000);
  };

  const sketchfabUrl = `https://sketchfab.com/models/${currentModel.uid}/embed?autostart=1&autospin=0.3&transparent=0&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0&camera=0&preload=1&ui_hint=0&ui_color=38bdf8&ui_controls=0&scrollwheel=1&dnt=1`;

  return (
    <div className="space-y-6 pb-12">
      <header className="pt-4">
        <div className="glass mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium">
          <Activity className="h-3.5 w-3.5 text-primary" />
          World-first feature
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Health <span className="text-gradient">Twin 3D</span>
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Salinan digital tubuhmu yang hidup. Putar, zoom, dan klik organ untuk info detail.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* 3D ANATOMY VIEWER — Sketchfab Embed */}
        <div
          className="relative overflow-hidden rounded-3xl"
          style={{
            background: "linear-gradient(145deg, #0a0e1a 0%, #111827 50%, #0f172a 100%)",
            border: "1px solid rgba(99, 179, 237, 0.15)",
            boxShadow: "0 0 80px rgba(56, 128, 255, 0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Toolbar */}
          <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
            <button
              onClick={() => setViewMode("muscular")}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                viewMode === "muscular"
                  ? "bg-blue-500/30 text-blue-300 shadow-lg shadow-blue-500/20"
                  : "bg-black/40 text-gray-400 hover:bg-black/60 hover:text-gray-200"
              }`}
              title="Muscular System"
            >
              <Layers className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("skeleton")}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                viewMode === "skeleton"
                  ? "bg-blue-500/30 text-blue-300 shadow-lg shadow-blue-500/20"
                  : "bg-black/40 text-gray-400 hover:bg-black/60 hover:text-gray-200"
              }`}
              title="Skeletal System"
            >
              <Eye className="h-4 w-4" />
            </button>
            <div className="my-1 h-px bg-white/10" />
            <button
              onClick={triggerScan}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                scanActive
                  ? "bg-cyan-500/30 text-cyan-300"
                  : "bg-black/40 text-gray-400 hover:bg-black/60 hover:text-gray-200"
              }`}
              title="Full Body Scan"
            >
              <Scan className="h-4 w-4" />
            </button>
          </div>

          {/* View Mode Label */}
          <div className="absolute top-4 right-4 z-20">
            <div className="flex items-center gap-2 rounded-xl bg-black/50 px-3 py-2 text-xs text-gray-300 backdrop-blur-sm border border-white/5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              {viewMode === "muscular" ? "Muscular System" : "Skeletal System"}
            </div>
          </div>

          {/* Sketchfab 3D Viewer — REAL interactive 3D model */}
          <div className="relative" style={{ height: "60vh", minHeight: "520px" }}>
            {/* Loading state */}
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
                <div className="text-sm text-gray-400">Memuat model 3D anatomi...</div>
                <div className="text-xs text-gray-500">{currentModel.name}</div>
              </div>
            )}

            {/* Scan Line */}
            {scanActive && (
              <motion.div
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 3, ease: "linear" }}
                className="absolute left-0 right-0 z-30 h-0.5 pointer-events-none"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.9), transparent)",
                  boxShadow: "0 0 30px rgba(56, 189, 248, 0.6), 0 0 60px rgba(56, 189, 248, 0.3)",
                }}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={viewMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full w-full relative"
              >
                <iframe
                  title={currentModel.name}
                  src={sketchfabUrl}
                  className="h-full w-full border-0"
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  onLoad={() => setIframeLoaded(true)}
                  style={{
                    background: "#0a0e1a",
                  }}
                />
                {/* Cover Sketchfab bottom-left logo */}
                <div className="absolute bottom-0 left-0 w-40 h-16 pointer-events-none" style={{ background: "linear-gradient(135deg, #0a0e1a 60%, transparent)" }} />
                {/* Cover Sketchfab top-right info button */}
                <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none" style={{ background: "linear-gradient(225deg, #0a0e1a 40%, transparent)" }} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom info bar */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-3 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
            }}
          >
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-blue-400" />
                AuroraMed Anatomy Engine v2.4
              </span>
              <span className="hidden sm:inline text-gray-500">
                {currentModel.name} • Interactive 3D
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="font-mono">
                HR: <span className="text-emerald-400">{heartBeat}</span> BPM
              </span>
              <span className="font-mono">
                SpO₂: <span className="text-cyan-400">98</span>%
              </span>
            </div>
          </div>

          {/* Interaction hint */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <div className="flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-xs text-gray-400 backdrop-blur-sm border border-white/5">
              <Move3D className="h-3.5 w-3.5 text-blue-400" />
              Drag untuk putar • Scroll untuk zoom • Shift+drag untuk pan
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — Organ Details */}
        <div className="space-y-3">
          {/* Organ Selector Buttons */}
          {ORGANS.map((o, i) => (
            <motion.button
              key={o.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setActive(o.id)}
              className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all ${
                active === o.id
                  ? "glass-strong scale-[1.02] shadow-elevated"
                  : "glass hover:scale-[1.01]"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${o.color} transition-all ${
                  active === o.id ? "bg-white/80 shadow-lg" : "bg-white/60"
                }`}
                style={active === o.id ? { boxShadow: `0 0 20px ${o.glowColor}` } : {}}
              >
                <o.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{o.label}</span>
                  <span className="text-[10px] text-muted-foreground italic">{o.latinName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      o.statusType === "optimal"
                        ? "bg-emerald-500"
                        : o.statusType === "warning"
                          ? "bg-amber-500"
                          : "bg-blue-500"
                    }`}
                  />
                  {o.status}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg font-bold text-gradient">{o.value}</div>
              </div>
              <ChevronRight
                className={`h-4 w-4 text-muted-foreground transition-transform ${active === o.id ? "rotate-90 text-primary" : ""}`}
              />
            </motion.button>
          ))}

          {/* Detail Panel for Active Organ */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="glass-strong rounded-2xl p-5"
            >
              <div className="mb-3 flex items-center gap-2">
                <activeOrgan.icon className={`h-5 w-5 ${activeOrgan.color}`} />
                <h3 className="font-display text-lg font-bold">{activeOrgan.label}</h3>
                <span className="text-xs text-muted-foreground italic">— {activeOrgan.latinName}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{activeOrgan.description}</p>

              {/* Metrics Grid */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {activeOrgan.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-white/40 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {m.label}
                    </div>
                    <div className="mt-1 font-display text-xl font-bold text-gradient">{m.value}</div>
                    <div className="text-[10px] text-muted-foreground">{m.unit}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Health Score */}
          <div className="glass mt-4 rounded-2xl p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Skor kesehatan harian
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div className="font-display text-5xl font-bold text-gradient">87</div>
              <div className="text-right text-xs text-emerald-600">
                ↑ 4 dari kemarin
                <br />
                <span className="text-muted-foreground">Pertahankan!</span>
              </div>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/50">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "87%" }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="h-full rounded-full bg-gradient-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
