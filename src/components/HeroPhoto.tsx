import { motion } from "framer-motion";
import { useT } from "../i18n/LanguageProvider";

export default function HeroPhoto() {
  const { profile } = useT();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="relative shrink-0"
    >
      {/* Violet glow halo (large soft fade extending into background) */}
      <div
        aria-hidden
        className="absolute inset-0 scale-[1.4] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(124,92,255,0.55) 0%, rgba(124,92,255,0.22) 40%, rgba(124,92,255,0.08) 65%, transparent 85%)",
          filter: "blur(40px)",
        }}
      />

      {/* Photo — circle with soft edge fade into glow */}
      <div className="relative rounded-full overflow-hidden w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px]">
        <img
          src={profile.photo}
          alt={profile.name}
          className="w-full h-full object-cover select-none"
          draggable={false}
          style={{
            objectPosition: "center 18%",
            maskImage:
              "radial-gradient(circle closest-side, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(circle closest-side, black 0%, black 60%, transparent 100%)",
          }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    </motion.div>
  );
}
