import AboutSection from './components/about/AboutSection';
import ExperienceTimeline from './components/about/ExperienceTimeline';
import ScrollToTop from './components/common/ScrollToTop';
import ContactSection from './components/contact/ContactSection';
import Hero from './components/home/Hero';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ProjectsSection from './components/projects/ProjectsSection';
import SkillsSection from './components/skills/SkillsSection';
import { ThemeProvider } from './hooks/useTheme';

export default function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceTimeline />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </ThemeProvider>
  );
}
