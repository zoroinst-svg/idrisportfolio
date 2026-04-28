import { motion } from "framer-motion";
import { Brain, Mic, Phone, Volume2 } from "lucide-react";

type Step = {
  Icon: typeof Mic;
  label: string;
  sub: string;
};

const steps: Step[] = [
  { Icon: Phone, label: "Twilio", sub: "PSTN" },
  { Icon: Mic, label: "STT", sub: "Whisper" },
  { Icon: Brain, label: "LLM", sub: "vLLM · Qwen3" },
  { Icon: Volume2, label: "TTS", sub: "Qwen3-TTS" },
];

export default function VoiceArch() {
  return (
    <div className="mt-5">
      <div className="text-[10px] uppercase tracking-[0.18em] text-ink-dim mb-3">
        Pipeline
      </div>
      <div className="relative">
        <div className="absolute left-[12%] right-[12%] top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-accent/0 via-accent/40 to-accent/0" />
        <div className="relative grid grid-cols-4 gap-1.5">
          {steps.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative flex flex-col items-center gap-1"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-bg shadow-[0_0_0_3px_rgba(124,92,255,0.05)]">
                <s.Icon className="h-4 w-4 text-accent-soft" />
              </div>
              <div className="text-[11px] font-medium text-ink leading-none mt-1">
                {s.label}
              </div>
              <div className="text-[9px] text-ink-dim leading-none">
                {s.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
        <div className="rounded-md border border-line bg-bg-soft/50 py-1.5 px-2">
          <div className="text-[10px] text-ink-dim">GPU</div>
          <div className="text-[11px] text-ink font-medium">A6000 · 48GB</div>
        </div>
        <div className="rounded-md border border-line bg-bg-soft/50 py-1.5 px-2">
          <div className="text-[10px] text-ink-dim">Host</div>
          <div className="text-[11px] text-ink font-medium">RunPod</div>
        </div>
        <div className="rounded-md border border-line bg-bg-soft/50 py-1.5 px-2">
          <div className="text-[10px] text-ink-dim">Services</div>
          <div className="text-[11px] text-ink font-medium">4× orchestrated</div>
        </div>
      </div>
    </div>
  );
}
