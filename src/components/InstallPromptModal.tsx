import React, { useEffect, useState } from 'react';
import { Compass, Download, MoreVertical, PlusSquare, Share, X } from 'lucide-react';
import { PwaInstallState } from '../hooks/usePwaInstall';
import { BrandLogo } from './ui';

interface InstallPromptModalProps {
  open: boolean;
  onClose: () => void;
  pwaInstall: PwaInstallState;
  showGuideDirectly?: boolean;
}

export const INSTALL_DISMISSED_KEY = 'mandiri_umrah_install_dismissed_v1';

export const InstallPromptModal: React.FC<InstallPromptModalProps> = ({
  open,
  onClose,
  pwaInstall,
  showGuideDirectly = false,
}) => {
  const [installing, setInstalling] = useState(false);
  const [forceManual, setForceManual] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForceManual(showGuideDirectly || !pwaInstall.canPrompt);
  }, [open, pwaInstall.canPrompt, showGuideDirectly]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open || pwaInstall.isInstalled) return null;

  const canNativeInstall = pwaInstall.canPrompt && !forceManual;

  const handleInstall = async () => {
    if (!pwaInstall.canPrompt) {
      setForceManual(true);
      return;
    }
    setInstalling(true);
    try {
      const result = await pwaInstall.triggerInstall();
      if (result === 'accepted') onClose();
      else if (result === 'unavailable') setForceManual(true);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-2xl border-2 border-[#0F172A] bg-white p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogo size={42} />
            <div>
              <h2 id="install-modal-title" className="t-h1">
                {pwaInstall.isIos ? 'Pasang di iPhone' : 'Pasang Aplikasi'}
              </h2>
              <p className="t-meta">Akses cepat &amp; bisa dipakai offline</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup popup"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] active:bg-[#E2E8F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Device-specific guidance: iOS Safari never allows JS install prompts */}
        {!canNativeInstall && pwaInstall.isIos && (
          <div className="mt-4 space-y-2.5 rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-3.5 text-[13px] leading-snug text-[#0F172A]">
            <div className="t-label text-[#854D0E]">Cara Pasang Lewat Safari</div>
            <div className="flex items-start gap-2.5">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                Pastikan dibuka di browser <strong>Safari</strong> (bukan dari WhatsApp).
              </span>
            </div>
            <div className="flex items-start gap-2.5 border-t border-[#FDE047]/70 pt-2">
              <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                Ketuk ikon <strong>Bagikan</strong> di bar bawah Safari.
              </span>
            </div>
            <div className="flex items-start gap-2.5 border-t border-[#FDE047]/70 pt-2">
              <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                Pilih <strong>Tambah ke Layar Utama</strong> → ketuk <strong>Tambah</strong>.
              </span>
            </div>
          </div>
        )}

        {!canNativeInstall && !pwaInstall.isIos && (
          <div className="mt-4 space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[12.5px] leading-snug text-[#1E293B]">
            <div className="flex items-start gap-2">
              <MoreVertical className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                <strong>Android (Chrome):</strong> Ketuk <strong>⋮</strong> →{' '}
                <strong>Tambahkan ke layar utama</strong>.
              </span>
            </div>
            <div className="flex items-start gap-2 border-t border-[#E2E8F0] pt-2">
              <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                <strong>iPhone (Safari):</strong> Ketuk <strong>Bagikan</strong> →{' '}
                <strong>Tambah ke Layar Utama</strong>.
              </span>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2">
          {canNativeInstall ? (
            <>
              <button
                type="button"
                disabled={installing}
                onClick={handleInstall}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F172A] bg-[#FACC15] py-2.5 text-[14px] font-extrabold text-[#0F172A] active:bg-[#EAB308] disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                {installing ? 'Memasang...' : 'Pasang Sekarang'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 text-[13.5px] font-extrabold text-[#475569] active:bg-[#E2E8F0]"
              >
                Nanti Saja
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-[#0F172A] bg-[#FACC15] py-2.5 text-[14px] font-extrabold text-[#0F172A] active:bg-[#EAB308]"
            >
              Saya Mengerti
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
