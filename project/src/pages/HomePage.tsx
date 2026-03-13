import { lazy, Suspense } from 'react';

const Hero = lazy(() => import('../components/Hero').then((m) => ({ default: m.Hero })));
const About = lazy(() => import('../components/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('../components/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('../components/Projects').then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import('../components/Experience').then((m) => ({ default: m.Experience })));
const Achievements = lazy(() => import('../components/Achievements').then((m) => ({ default: m.Achievements })));
const Publications = lazy(() => import('../components/Publications').then((m) => ({ default: m.Publications })));
const Certifications = lazy(() => import('../components/Certifications').then((m) => ({ default: m.Certifications })));
const GitHubStats = lazy(() => import('../components/GitHubStats').then((m) => ({ default: m.GitHubStats })));
const LiveMetricsDashboard = lazy(() =>
  import('../components/LiveMetricsDashboard').then((m) => ({ default: m.LiveMetricsDashboard }))
);
const Testimonials = lazy(() => import('../components/Testimonials').then((m) => ({ default: m.Testimonials })));
const ResumePanel = lazy(() => import('../components/ResumePanel').then((m) => ({ default: m.ResumePanel })));
const ServicesAvailability = lazy(() =>
  import('../components/ServicesAvailability').then((m) => ({ default: m.ServicesAvailability }))
);
const NowSection = lazy(() => import('../components/NowSection').then((m) => ({ default: m.NowSection })));
const WritingSection = lazy(() => import('../components/WritingSection').then((m) => ({ default: m.WritingSection })));
const ChangelogTimeline = lazy(() =>
  import('../components/ChangelogTimeline').then((m) => ({ default: m.ChangelogTimeline }))
);
const FAQSection = lazy(() => import('../components/FAQSection').then((m) => ({ default: m.FAQSection })));
const VideoIntro = lazy(() => import('../components/VideoIntro').then((m) => ({ default: m.VideoIntro })));
const ArchitectureDiagram = lazy(() =>
  import('../components/ArchitectureDiagram').then((m) => ({ default: m.ArchitectureDiagram }))
);
const ProjectPlaygrounds = lazy(() =>
  import('../components/ProjectPlaygrounds').then((m) => ({ default: m.ProjectPlaygrounds }))
);
const AskMeAnythingBot = lazy(() =>
  import('../components/AskMeAnythingBot').then((m) => ({ default: m.AskMeAnythingBot }))
);
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })));

function SectionFallback() {
  return <div className="px-6 py-14 text-center text-sm text-gray-500">Loading section...</div>;
}

export function HomePage() {
  return (
    <Suspense fallback={<SectionFallback />}>
      <main id="home">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ArchitectureDiagram />
        <ProjectPlaygrounds />
        <Experience />
        <Achievements />
        <Publications />
        <Certifications />
        <GitHubStats />
        <LiveMetricsDashboard />
        <Testimonials />
        <ResumePanel />
        <ServicesAvailability />
        <NowSection />
        <WritingSection />
        <ChangelogTimeline />
        <FAQSection />
        <VideoIntro />
        <AskMeAnythingBot />
        <Contact />
      </main>
    </Suspense>
  );
}
