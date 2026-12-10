import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const DISMISS_KEY = "lb_announcement_gmn_v1";

const WHATSAPP_NUMBER = "5551996737359";
const WA_DIAG = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, Leonardo! Vi o aviso no site e quero solicitar uma avaliação para Google Ads ou Perfil da Empresa no Google."
)}`;

function isDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function AnnouncementBar() {
  const [visible, setVisible] = useState(() => !isDismissed());

  const googleStrip = (
    <div className="grid grid-cols-4 h-[3px] w-full" aria-hidden="true">
      <div className="bg-[#1a73e8]" />
      <div className="bg-[#ea4335]" />
      <div className="bg-[#fbbc04]" />
      <div className="bg-[#34a853]" />
    </div>
  );

  if (!visible) {
    return (
      <div className="relative z-50">
        {googleStrip}
      </div>
    );
  }

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // localStorage indisponível
    }
    setVisible(false);
  };

  return (
    <div className="relative z-50">
      {googleStrip}
      <div className="bg-gold text-ink">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
          <a
            href={WA_DIAG}
            target="_blank"
            rel="noreferrer"
            className="flex-1 text-center text-xs sm:text-sm font-bold leading-snug hover:underline underline-offset-2 decoration-2"
          >
            <span className="font-black">Especialista em Google:</span>{" "}
            Otimização GMN R$ 497 (+ site incluso) · Google Ads + Site &amp; NFC de brinde{" "}
            <span aria-hidden="true">-&gt;</span>
          </a>
          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle
              compact
              className="border-black/20 bg-white/80 text-slate-900 hover:bg-white"
            />
            <button
              onClick={dismiss}
              aria-label="Fechar aviso"
              className="p-1 text-ink/70 hover:text-ink transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="w-4 h-4">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
