import { useState } from "react";
import { Check, Copy } from "lucide-react";

const DISPLAY_PHONE = "(51) 99673-7359";
const RAW_PHONE = "51996737359";

interface CopyPhoneButtonProps {
  className?: string;
  label?: string;
}

export function CopyPhoneButton({
  className = "",
  label = `Copiar WhatsApp: ${DISPLAY_PHONE}`,
}: CopyPhoneButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(RAW_PHONE);
      } else if (typeof document !== "undefined") {
        const input = document.createElement("input");
        input.value = RAW_PHONE;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-xs sm:text-sm font-semibold text-text hover:border-accent/60 hover:text-accent transition-all ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="text-emerald-400">WhatsApp copiado: {DISPLAY_PHONE}</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
