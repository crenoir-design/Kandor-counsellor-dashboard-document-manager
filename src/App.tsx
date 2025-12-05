import { useState, useEffect } from 'react';
import VaultHome from './components/VaultHome';
import StudentDocumentOverview from './components/StudentDocumentOverview';
import ComponentLibrary from './components/ComponentLibrary';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './components/ThemeProvider';
import { StyleProvider, useStyle } from './components/StyleProvider';
import { BackgroundProvider } from './components/BackgroundProvider';
import { CursorEffectsProvider } from './components/CursorEffectsProvider';
import UnifiedControlBar from './components/UnifiedControlBar';
import BackgroundRenderer from './components/BackgroundRenderer';
import KeyboardShortcuts, { useKeyboardShortcut } from './components/KeyboardShortcuts';
import CommandPalette from './components/CommandPalette';
import { PageTransition } from './components/PageTransition';
import { AnimatePresence } from 'motion/react';

export type Student = {
  id: string;
  name: string;
  photo: string;
  grade: string;
  lastActive: string;
  completionProgress: number;
  readiness: number;
  status: 'on_track' | 'needs_help' | 'critical';
  nextCriticalDoc?: string;
  isFavorite: boolean;
};

function AppContent() {
  const style = useStyle();
  const [currentView, setCurrentView] = useState<'home' | 'student' | 'components'>('home');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  useEffect(() => {
    const handleNavigateStudent = (e: CustomEvent) => {
      handleOpenStudentVault(e.detail.studentId);
    };

    window.addEventListener('navigate-student', handleNavigateStudent as EventListener);
    return () => {
      window.removeEventListener('navigate-student', handleNavigateStudent as EventListener);
    };
  }, []);

  const handleOpenStudentVault = (studentId: string) => {
    setSelectedStudentId(studentId);
    setCurrentView('student');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedStudentId(null);
  };
  
  const handleOpenComponents = () => {
    setCurrentView('components');
  };

  // Keyboard shortcuts
  useKeyboardShortcut(['g', 'h'], handleBackToHome, { enabled: currentView !== 'home' });
  useKeyboardShortcut(['Escape'], handleBackToHome, { enabled: currentView !== 'home' });
  useKeyboardShortcut(['g', 'c'], handleOpenComponents, { enabled: true });

  return (
    <div className="min-h-screen relative">
      <BackgroundRenderer />
      <div className={`min-h-screen relative z-10`}>
      <UnifiedControlBar onOpenComponents={handleOpenComponents} currentView={currentView} />
      <KeyboardShortcuts />
      <CommandPalette 
        onNavigateHome={handleBackToHome}
        onOpenStudent={handleOpenStudentVault}
      />
      <Toaster />
      
      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <PageTransition key="home">
            <VaultHome onOpenStudentVault={handleOpenStudentVault} />
          </PageTransition>
        ) : currentView === 'components' ? (
          <PageTransition key="components">
            <ComponentLibrary />
          </PageTransition>
        ) : (
          <PageTransition key="student">
            <StudentDocumentOverview
              studentId={selectedStudentId!}
              onBack={handleBackToHome}
            />
          </PageTransition>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BackgroundProvider>
      <StyleProvider>
        <CursorEffectsProvider>
          <ThemeProvider>
            <AppContent />
          </ThemeProvider>
        </CursorEffectsProvider>
      </StyleProvider>
    </BackgroundProvider>
  );
}