import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import profile from './data/profile.json';

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} toggleTheme={toggle} name={profile.basics.name} />
      <main>
        <Hero data={profile.basics} />
        <About text={profile.basics.about} />
        <Experience items={profile.experience} />
        <Skills items={profile.skills} />
        <Projects items={profile.projects} />
        <Education items={profile.education} />
        <Certifications items={profile.certifications} />
        {profile.recommendations?.length > 0 && <Testimonials items={profile.recommendations} />}
        <Contact data={profile.basics} />
      </main>
      <Footer data={profile.basics} />
    </div>
  );
}
