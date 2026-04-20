import { motion } from "framer-motion";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Primary Cyan Blob */}
      <motion.div
        className="aurora-blob"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 120, 0],
          scale: [1, 1.2, 0.9, 1],
          rotate: [0, 90, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          width: 520,
          height: 520,
          top: -120,
          left: -120,
          background: "radial-gradient(circle, oklch(0.75 0.18 235) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />
      
      {/* Secondary Indigo Blob */}
      <motion.div
        className="aurora-blob"
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 150, -100, 0],
          scale: [1, 0.8, 1.1, 1],
          rotate: [360, 180, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          width: 460,
          height: 460,
          top: "20%",
          right: -140,
          background: "radial-gradient(circle, oklch(0.82 0.14 200) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      {/* Tertiary Violet Blob */}
      <motion.div
        className="aurora-blob"
        animate={{
          x: [0, 80, -100, 0],
          y: [0, -120, 60, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          width: 600,
          height: 600,
          bottom: -200,
          left: "25%",
          background: "radial-gradient(circle, oklch(0.7 0.2 265) 0%, transparent 70%)",
          filter: "blur(110px)",
        }}
      />
    </div>
  );
}
