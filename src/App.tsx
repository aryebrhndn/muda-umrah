import React, { useEffect, useState } from 'react';
import { BookOpen, ClipboardList, Landmark, LayoutGrid } from 'lucide-react';
import { EbookTab } from './components/EbookTab';
import { HomeTab } from './components/HomeTab';
import { INSTALL_DISMISSED_KEY, InstallPromptModal } from './components/InstallPromptModal';
import { ProfileView } from './components/MeTab';
import { PrepareTab } from './components/PrepareTab';
import { WorshipTab } from './components/WorshipTab';
import { UI_TEXT } from './data/i18n';
import { usePwaInstall } from './hooks/usePwaInstall';
import { AppStoreProvider, useAppStore } from './store/useAppStore';
import {
  ChecklistSub,
  FinanceSub,
  GuideSegment,
  MainTab,
  PlanSection,
  PlanTarget,
  ProfileSubView,
  ScheduleSub,
  ToolsSub,
  WorshipStep,
} from './types';

const AppShell: React.FC = () => {
  const { state } = useAppStore();
  const pwaInstall = usePwaInstall();
  const t = UI_TEXT[state.lang].tabs;

  const [activeTab, setActiveTab] = useState<MainTab>('home');

  // Plan segmented states
  const [planSection, setPlanSection] = useState<PlanSection>('checklist');
  const [checklistSub, setChecklistSub] = useState<ChecklistSub>('documents');
  const [financeSub, setFinanceSub] = useState<FinanceSub>('cost');
  const [scheduleSub, setScheduleSub] = useState<ScheduleSub>('itinerary');
  const [toolsSub, setToolsSub] = useState<ToolsSub>('qibla');

  // Worship direct 4-step state
  const [worshipStep, setWorshipStep] = useState<WorshipStep>('tawaf');

  // Guide state
  const [guideSegment, setGuideSegment] = useState<GuideSegment>('chapters');
  const [ebookChapter, setEbookChapter] = useState<string | null>(null);

  // Profile overlay state (replaces 5th tab)
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileSub, setProfileSub] = useState<ProfileSubView>('root');

  // First-load Install App popup
  const [installModalOpen, setInstallModalOpen] = useState(false);

  useEffect(() => {
    if (pwaInstall.isInstalled) {
      setInstallModalOpen(false);
      return;
    }
    try {
      if (localStorage.getItem(INSTALL_DISMISSED_KEY) === '1') return;
    } catch {
      // ignore storage read errors
    }
    const timer = window.setTimeout(() => setInstallModalOpen(true), 350);
    return () => window.clearTimeout(timer);
  }, [pwaInstall.isInstalled]);

  const dismissInstallModal = () => {
    setInstallModalOpen(false);
    try {
      localStorage.setItem(INSTALL_DISMISSED_KEY, '1');
    } catch {
      // ignore storage write errors
    }
  };

  const openPlan = (target: PlanTarget) => {
    setProfileOpen(false);
    setActiveTab('plan');
    setPlanSection(target.section);
    if (target.checklist) setChecklistSub(target.checklist);
    if (target.finance) setFinanceSub(target.finance);
    if (target.schedule) setScheduleSub(target.schedule);
    if (target.tools) setToolsSub(target.tools);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openWorship = (step: WorshipStep) => {
    setProfileOpen(false);
    setActiveTab('worship');
    setWorshipStep(step);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openChapter = (chapterId: string) => {
    setProfileOpen(false);
    setActiveTab('guide');
    setEbookChapter(chapterId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openProfile = (sub: ProfileSubView = 'root') => {
    setProfileSub(sub);
    setProfileOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleTabTap = (tab: MainTab) => {
    setProfileOpen(false);
    if (tab === activeTab && tab === 'guide') {
      setEbookChapter(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const navItems: { id: MainTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.home, icon: <LayoutGrid className="h-4 w-4" /> },
    { id: 'plan', label: t.plan, icon: <ClipboardList className="h-4 w-4" /> },
    { id: 'worship', label: t.worship, icon: <Landmark className="h-4 w-4" /> },
    { id: 'guide', label: t.guide, icon: <BookOpen className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[480px] border-x border-[#E2E8F0] bg-[#F8FAFC] pb-[88px]">
      <main className="w-full">
        {profileOpen ? (
          <ProfileView
            subView={profileSub}
            onChangeSubView={setProfileSub}
            onClose={() => setProfileOpen(false)}
            pwaInstall={pwaInstall}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeTab
                onOpenPlan={openPlan}
                onOpenWorship={openWorship}
                onOpenChapter={openChapter}
                onOpenProfile={openProfile}
              />
            )}
            {activeTab === 'plan' && (
              <PrepareTab
                section={planSection}
                checklistSub={checklistSub}
                financeSub={financeSub}
                scheduleSub={scheduleSub}
                toolsSub={toolsSub}
                onChangeSection={setPlanSection}
                onChangeChecklistSub={setChecklistSub}
                onChangeFinanceSub={setFinanceSub}
                onChangeScheduleSub={setScheduleSub}
                onChangeToolsSub={setToolsSub}
                onOpenProfile={() => openProfile('root')}
              />
            )}
            {activeTab === 'worship' && (
              <WorshipTab
                step={worshipStep}
                onChangeStep={setWorshipStep}
                onOpenProfile={() => openProfile('root')}
              />
            )}
            {activeTab === 'guide' && (
              <EbookTab
                activeChapterId={ebookChapter}
                segment={guideSegment}
                onSelectChapter={setEbookChapter}
                onChangeSegment={setGuideSegment}
                onOpenProfile={() => openProfile('root')}
              />
            )}
          </>
        )}
      </main>

      {/* Fixed-Size 4-Tab Flat Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Utama"
        className="pb-safe fixed bottom-0 left-1/2 z-30 box-border w-full max-w-[480px] -translate-x-1/2 border-t border-[#E2E8F0] bg-white px-3 pt-2"
      >
        <div className="grid h-[56px] grid-cols-4 gap-1.5">
          {navItems.map((item) => {
            const active = !profileOpen && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabTap(item.id)}
                className={`flex h-full flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-[#FACC15] text-[#0F172A]'
                    : 'bg-transparent text-[#64748B] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      <InstallPromptModal
        open={installModalOpen}
        onClose={dismissInstallModal}
        pwaInstall={pwaInstall}
      />
    </div>
  );
};

export function App() {
  return (
    <AppStoreProvider>
      <AppShell />
    </AppStoreProvider>
  );
}

export default App;
