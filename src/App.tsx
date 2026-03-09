import { Preloader } from './components/Preloader/Preloader';
import { CustomCursor } from './components/Cursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Story } from './components/Story/Story';
import { SkillsGalaxy } from './components/Skills/SkillsGalaxy';
import { Experience } from './components/Experience/Experience';
import { Portfolio } from './components/Portfolio/Portfolio';
import { Services } from './components/Services/Services';
import { ContactAI } from './components/Contact/ContactAI';

function App() {
  return (
    <div className="bg-bg-dark min-h-screen text-slate-200 selection:bg-accent/30 selection:text-white pb-0 font-sans cursor-none">
      <Preloader />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <Story />
        <SkillsGalaxy />
        <Experience />
        <Services />
        <Portfolio />
        <ContactAI />
      </main>
    </div>
  );
}

export default App;
