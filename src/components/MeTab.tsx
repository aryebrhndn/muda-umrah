import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenText,
  Check,
  Download,
  NotebookPen,
  RotateCcw,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { PwaInstallState } from '../hooks/usePwaInstall';
import { useAppStore } from '../store/useAppStore';
import { Lang, ProfileSubView } from '../types';
import { GuidebookModal } from './GuidebookModal';
import { FlatRow, SectionLabel, SubPageHeader } from './ui';

interface ProfileViewProps {
  subView: ProfileSubView;
  onChangeSubView: (v: ProfileSubView) => void;
  onClose: () => void;
  pwaInstall: PwaInstallState;
}

const NotesView: React.FC<{ onBack: () => void; title: string }> = ({ onBack, title }) => {
  const { state, addNote, deleteNote } = useAppStore();
  const [content, setContent] = useState('');

  return (
    <div className="pb-8">
      <SubPageHeader title={title} onBack={onBack} />
      <div className="space-y-4 px-4 pt-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!content.trim()) return;
            addNote(content);
            setContent('');
          }}
          className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5"
        >
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Catatan pribadi atau titipan doa..."
            className="w-full resize-none rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[13.5px] text-[#0F172A] outline-none focus:border-[#475569] focus:bg-white"
            required
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-[#FACC15] py-2.5 text-[13px] font-extrabold text-[#0F172A]"
          >
            Simpan
          </button>
        </form>

        {state.notes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center text-[13px] text-[#64748B]">
            Belum ada catatan.
          </div>
        ) : (
          <div className="space-y-2.5">
            {state.notes.map((n) => (
              <div key={n.id} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-[#0F172A]">
                  {n.content}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#F1F5F9] pt-2 text-[11px] text-[#64748B]">
                  <span>{new Date(n.createdAt).toLocaleDateString('id-ID')}</span>
                  <button
                    type="button"
                    onClick={() => deleteNote(n.id)}
                    className="flex items-center gap-1 font-semibold text-[#64748B] hover:text-[#0F172A]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ProfileView: React.FC<ProfileViewProps> = ({
  subView,
  onChangeSubView,
  onClose,
  pwaInstall,
}) => {
  const { state, setLang, exportJson, importJson, resetAllData } = useAppStore();
  const t = UI_TEXT[state.lang].profile;
  const fileRef = useRef<HTMLInputElement>(null);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const [installHint, setInstallHint] = useState<string | null>(null);
  const [guidebookOpen, setGuidebookOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  if (subView === 'notes') return <NotesView title={t.notes} onBack={() => onChangeSubView('root')} />;

  const langs: { code: Lang; label: string }[] = [
    { code: 'id', label: 'Indonesia' },
    { code: 'ms', label: 'Melayu' },
    { code: 'en', label: 'English' },
  ];

  const handleInstallClick = async () => {
    if (pwaInstall.isInstalled) return;
    if (pwaInstall.canPrompt) {
      const result = await pwaInstall.triggerInstall();
      if (result === 'accepted') setInstallHint(null);
      return;
    }
    if (pwaInstall.isIos) {
      setInstallHint('Safari: ketuk Bagikan → Tambah ke Layar Utama.');
    } else {
      setInstallHint('Buka menu browser (⋮) → Install App / Tambah ke Layar Utama.');
    }
  };

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mandiri-umrah-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Backup tersimpan.');
    setTimeout(() => setBackupMsg(null), 2000);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(String(reader.result ?? ''));
      setBackupMsg(ok ? 'Data dipulihkan.' : 'File tidak valid.');
      setTimeout(() => setBackupMsg(null), 2500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="pb-8">
      <SubPageHeader title={t.title} onBack={onClose} />
      <div className="space-y-5 px-4 pt-4">
        {/* Direct Install App Button */}
        <div>
          <button
            type="button"
            onClick={handleInstallClick}
            disabled={pwaInstall.isInstalled}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border py-3.5 text-[14px] font-extrabold transition-colors ${
              pwaInstall.isInstalled
                ? 'border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]'
                : 'border-[#FDE047] bg-[#FACC15] text-[#0F172A] active:bg-[#EAB308]'
            }`}
          >
            {pwaInstall.isInstalled ? (
              <>
                <Check className="h-4.5 w-4.5" />
                {t.installed}
              </>
            ) : (
              <>
                <Smartphone className="h-4.5 w-4.5" />
                {t.install}
              </>
            )}
          </button>
          {installHint && (
            <p className="mt-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-center text-[12px] font-medium text-[#475569]">
              {installHint}
            </p>
          )}
        </div>

        {/* Language Switcher */}
        <section>
          <SectionLabel>{t.language}</SectionLabel>
          <div className="grid grid-cols-3 gap-2">
            {langs.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`rounded-xl border py-2.5 text-[13px] font-bold ${
                  state.lang === l.code
                    ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#E2E8F0] bg-white text-[#475569]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </section>

        {/* Guidebook & Personal Notes */}
        <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0]">
          <FlatRow
            icon={<BookOpenText className="h-4 w-4" />}
            title={t.guidebookTitle}
            meta={t.guidebookMeta}
            badge="PDF"
            onClick={() => setGuidebookOpen(true)}
          />
          <FlatRow
            icon={<NotebookPen className="h-4 w-4" />}
            title={t.notes}
            badge={state.notes.length ? `${state.notes.length}` : undefined}
            onClick={() => onChangeSubView('notes')}
          />
        </div>

        {/* Data Backup & Reset */}
        <section className="space-y-2.5">
          <SectionLabel>{t.backup}</SectionLabel>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[13px] font-bold text-[#0F172A] active:bg-[#F8FAFC]"
            >
              <Download className="h-4 w-4" />
              {t.exportJson}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[13px] font-bold text-[#0F172A] active:bg-[#F8FAFC]"
            >
              <Upload className="h-4 w-4" />
              {t.importJson}
            </button>
            <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
          </div>

          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] py-2.5 text-[13px] font-extrabold text-[#B91C1C] active:bg-[#FEE2E2]"
          >
            <RotateCcw className="h-4 w-4" />
            {t.resetData}
          </button>

          {backupMsg && (
            <p className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-center text-[12.5px] font-bold text-[#0F172A]">
              {backupMsg}
            </p>
          )}
        </section>
      </div>

      <GuidebookModal open={guidebookOpen} onClose={() => setGuidebookOpen(false)} />

      {/* Confirmation Modal for Reset All Data */}
      {resetModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          onClick={() => setResetModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[380px] rounded-2xl border-2 border-[#0F172A] bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h2 id="reset-modal-title" className="t-h1">
                {t.resetConfirmTitle}
              </h2>
            </div>

            <p className="t-body mt-3 text-[#334155]">{t.resetConfirmDesc}</p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setResetModalOpen(false)}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 text-[13.5px] font-extrabold text-[#0F172A] active:bg-[#E2E8F0]"
              >
                {t.resetCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  setResetModalOpen(false);
                  setBackupMsg(t.resetDone);
                  setTimeout(() => setBackupMsg(null), 3000);
                }}
                className="rounded-xl border border-[#991B1B] bg-[#DC2626] py-2.5 text-[13.5px] font-extrabold text-white active:bg-[#B91C1C]"
              >
                {t.resetConfirmBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
