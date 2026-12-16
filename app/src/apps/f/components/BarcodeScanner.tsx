import { useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X } from "lucide-react";
import type { Dict } from "../i18n";

interface Props {
  t: Dict;
  onResult: (code: string) => void;
  onClose: () => void;
}

export function BarcodeScanner({ t, onResult, onClose }: Props) {
  useEffect(() => {
    let scanner: Html5Qrcode | null = null;
    let cancelled = false;

    async function start() {
      scanner = new Html5Qrcode("f-qr-reader");
      try {
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 260, height: 160 } },
          (decoded) => {
            if (cancelled) return;
            onResult(decoded);
          },
          () => undefined,
        );
      } catch {
        onClose();
      }
    }

    void start();
    return () => {
      cancelled = true;
      if (scanner) {
        void scanner.stop().then(() => scanner?.clear()).catch(() => undefined);
      }
    };
  }, [onClose, onResult]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-5 shadow-2xl dark:bg-neutral-900">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-black">{t.scanner_title}</h3>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div id="f-qr-reader" className="overflow-hidden rounded-2xl bg-neutral-950" />
      </div>
    </div>
  );
}
