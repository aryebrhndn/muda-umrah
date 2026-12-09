import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  MoreVertical,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { PwaInstallState } from '../hooks/usePwaInstall';
import { BrandLogo } from './ui';

interface InstallPromptModalProps {
  open: boolean;
  onClose: () => void;
  pwaInstall: PwaInstallState;
  showGuideDirectly?: boolean;
}

type PlatformGuide = 'android' | 'ios';

export const INSTALL_DISMISSED_KEY = 'mandiri_umrah_install_dismissed_v1';

export const InstallPromptModal: React.FC<InstallPromptModalProps> = ({
  open,
  onClose,
  pwaInstall,
  showGuideDirectly = false,
}) => {
  const [platform, setPlatform] = useState<PlatformGuide>(() =>
    pwaInstall.isIos ? 'ios' : 'android'
  );
  const [showManualGuide, setShowManualGuide] = useState<boolean>(
    () => showGuideDirectly || !pwaInstall.canPrompt
  );
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPlatform(pwaInstall.isIos ? 'ios' : 'android');
    setShowManualGuide(showGuideDirectly || !pwaInstall.canPrompt);
  }, [open, pwaInstall.isIos, pwaInstall.canPrompt, showGuideDirectly]);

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

  const handleInstallAction = async () => {
    if (!pwaInstall.canPrompt) {
      setShowManualGuide(true);
      return;
    }
    setInstalling(true);
    try {
      const result = await pwaInstall.triggerInstall();
      if (result === 'accepted') {
        onClose();
      } else if (result === 'unavailable') {
        setShowManualGuide(true);
      }
    } finally {
      setInstalling(false);
    }
  };

  const androidSteps = [
    {
      title: 'Buka Menu Browser Chrome',
      desc: 'Ketuk ikon titik tiga (⋮) di pojok kanan atas layar HP Anda.',
    },
    {
      title: 'Pilih “Tambahkan ke layar utama”',
      desc: 'Atau pilih “Install app” / “Pasang aplikasi” pada daftar menu yang muncul.',
    },
    {
      title: 'Ketuk “Pasang” / “Install”',
      desc: 'Ikon Mandiri Umrah langsung muncul di layar depan HP dan siap dibuka kapan saja.',
    },
  ];

  const iosSteps = [
    {
      title: 'Pastikan Buka di Safari',
      desc: 'Jika membuka link dari WhatsApp, ketuk ikon kompas/Safari terlebih dahulu agar terbuka di aplikasi Safari.',
    },
    {
      title: 'Ketuk Tombol Bagikan (Share)',
      desc: 'Ketuk ikon kotak dengan panah menghadap ke atas di bagian bawah layar iPhone.',
    },
    {
      title: 'Pilih “Tambah ke Layar Utama”',
      desc: 'Geser menu ke bawah, ketuk “Tambah ke Layar Utama” (Add to Home Screen), lalu ketuk “Tambah”.',
    },
  ];

  const activeSteps = platform === 'ios' ? iosSteps : androidSteps;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-3.5 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88dvh] w-full max-w-[432px] flex-col overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-white"
      >
        {/* Warm Yellow Hero Header */}
        <header className="relative shrink-0 border-b-2 border-[#0F172A] bg-[#FACC15] px-4 py-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup popup pasang aplikasi"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F172A] bg-white text-[#0F172A] active:bg-[#F1F5F9]"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          <div className="flex items-center gap-3 pr-10">
            <div className="shrink-0 rounded-2xl border-2 border-[#0F172A] bg-white p-1">
              <BrandLogo size={44} />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                <WifiOff className="h-3 w-3" />
                Siap Pakai Offline
              </span>
              <h2
                id="install-modal-title"
                className="mt-1 text-[18px] font-extrabold leading-tight text-[#0F172A]"
              >
                Pasang Mandiri Umrah di HP
              </h2>
            </div>
          </div>

          <p className="mt-2.5 text-[13.5px] font-semibold leading-snug text-[#1E293B]">
            Pasang ke layar utama agar aplikasi langsung terbuka 1 ketuk dan doa ibadah tetap bisa
            dibaca tanpa kuota internet di Tanah Suci.
          </p>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
          {/* Quick Benefits */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-start gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDF9] p-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
              <span className="text-[12px] font-bold leading-snug text-[#0F172A]">
                Doa &amp; Panduan 100% Offline
              </span>
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-2.5">
              <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" />
              <span className="text-[12px] font-bold leading-snug text-[#0F172A]">
                Tanpa Play Store &amp; Tanpa Login
              </span>
            </div>
          </div>

          {/* Native One-Tap Install CTA (when browser supports prompt) */}
          {pwaInstall.canPrompt && (
            <div className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <button
                type="button"
                disabled={installing}
                onClick={handleInstallAction}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A] bg-[#FACC15] py-3 text-[14.5px] font-extrabold text-[#0F172A] active:bg-[#EAB308] disabled:opacity-60"
              >
                <Download className="h-4.5 w-4.5" />
                {installing ? 'Menyiapkan Pemasangan...' : 'Pasang Aplikasi Sekarang'}
              </button>

              <button
                type="button"
                onClick={() => setShowManualGuide((v) => !v)}
                className="w-full py-1 text-center text-[12.5px] font-bold text-[#334155] underline underline-offset-2"
              >
                {showManualGuide
                  ? 'Sembunyikan panduan cara pasang manual'
                  : 'Lihat panduan pasang manual (Android & iPhone)'}
              </button>
            </div>
          )}

          {/* Step-by-Step Visual Installation Guide */}
          {showManualGuide && (
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="t-label text-[#0F766E]">Panduan Pasang ke Layar Utama</div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPlatform('android')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-[12.5px] font-extrabold transition-colors ${
                      platform === 'android'
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#334155]'
                    }`}
                  >
                    <MoreVertical className="h-3.5 w-3.5" />
                    Android (Chrome)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlatform('ios')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-[12.5px] font-extrabold transition-colors ${
                      platform === 'ios'
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#334155]'
                    }`}
                  >
                    <Share className="h-3.5 w-3.5" />
                    iPhone (Safari)
                  </button>
                </div>
              </div>

              <ol className="divide-y divide-[#F1F5F9] px-3.5 py-1">
                {activeSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 py-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#0F172A] bg-[#FACC15] text-[12px] font-extrabold text-[#0F172A] tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="t-h3">{step.title}</div>
                      <p className="t-meta mt-0.5 text-[#334155]">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <footer className="shrink-0 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 text-[13.5px] font-extrabold text-[#0F172A] active:bg-[#E2E8F0]"
          >
            {pwaInstall.canPrompt
              ? 'Nanti Saja, Lanjut Buka Aplikasi'
              : 'Mengerti, Lanjut Buka Aplikasi'}
          </button>
        </footer>
      </div>
    </div>
  );
};
