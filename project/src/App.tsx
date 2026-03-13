import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { ParticleBackground } from './components/ParticleBackground';
import { Navigation } from './components/Navigation';
import { Route, Routes } from 'react-router-dom';
import { Suspense, lazy, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { siteConfig, ThemePersonality } from './config/site';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProjectCaseStudyPage = lazy(() =>
  import('./pages/ProjectCaseStudyPage').then((m) => ({ default: m.ProjectCaseStudyPage }))
);
const NowPage = lazy(() => import('./pages/NowPage').then((m) => ({ default: m.NowPage })));
const WritingPage = lazy(() => import('./pages/WritingPage').then((m) => ({ default: m.WritingPage })));

function App() {
  const [theme, setTheme] = useState<ThemePersonality>(() => {
    const saved = localStorage.getItem('portfolio-theme') as ThemePersonality | null;
    return saved || siteConfig.defaultTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden font-brand">
      <CustomCursor />
      <ScrollProgress />
      <ParticleBackground />
      <Navigation />
      <CommandPalette />
      <ThemeSwitcher theme={theme} onChange={setTheme} />

      <Suspense fallback={<div className="px-6 py-32 text-center text-gray-400">Loading page...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:projectId" element={<ProjectCaseStudyPage />} />
          <Route path="/now" element={<NowPage />} />
          <Route path="/writing" element={<WritingPage />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
