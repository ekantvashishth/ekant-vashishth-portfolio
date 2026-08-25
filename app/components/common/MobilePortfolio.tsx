'use client';

import { FOOTER_LINKS } from '../../constants/footer';
import { PROJECTS } from '../../constants/projects';
import { WORK_TIMELINE } from '../../constants/work';

const MobilePortfolio = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#11110f] text-[#f4f1e8]">
      <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#11110f]/95 px-6 py-4 backdrop-blur">
        <span className="font-serif text-lg">EV.</span>
        <div className="flex gap-5 text-[10px] uppercase tracking-[0.18em] text-white/60">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="px-6 pb-20 pt-16">
        <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#d4a373]">Frontend engineer · India</p>
        <h1 className="max-w-[11ch] font-serif text-[clamp(3.5rem,16vw,5.5rem)] leading-[0.88]">Ekant Vashishth.</h1>
        <div className="mt-10 flex items-end justify-between gap-6">
          <p className="max-w-[19rem] text-base leading-7 text-white/65">A frontend developer by profession, a creative at heart.</p>
          <span className="mb-1 text-2xl text-[#d4a373]">↓</span>
        </div>
      </header>

      <section id="projects" className="border-t border-white/15 px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-white/55">Selected projects</h2>
          <span className="text-xs text-[#d4a373]">01 — 06</span>
        </div>
        <div>
          {PROJECTS.slice(0, 6).map((project, index) => (
            <a className="group block border-b border-white/15 py-6 first:border-t" href={project.url} key={project.title} target="_blank" rel="noreferrer">
              <div className="flex items-start gap-4">
                <span className="pt-1 text-xs text-[#d4a373]">0{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-[1.65rem] leading-tight group-hover:text-[#d4a373]">{project.title}</h3>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-white/45">{project.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/55">{project.subtext}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="border-t border-white/15 px-6 py-12">
        <h2 className="mb-8 text-[10px] uppercase tracking-[0.3em] text-white/55">Work & education</h2>
        <div className="space-y-0">
          {WORK_TIMELINE.map((item) => (
            <div className="grid grid-cols-[5rem_1fr] gap-4 border-b border-white/15 py-5" key={`${item.year}-${item.title}`}>
              <span className="text-xs text-[#d4a373]">{item.year}</span>
              <div>
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-white/15 px-6 pb-14 pt-12">
        <h2 className="mb-8 text-[10px] uppercase tracking-[0.3em] text-white/55">Find me elsewhere</h2>
        <div className="grid grid-cols-2 gap-2">
          {FOOTER_LINKS.map((link) => (
            <a className="border border-white/25 px-4 py-4 text-sm transition-colors hover:border-[#d4a373] hover:text-[#d4a373]" href={link.url} key={link.name} target={link.url.startsWith('/') ? undefined : '_blank'} rel={link.url.startsWith('/') ? undefined : 'noreferrer'}>
              {link.name}
            </a>
          ))}
        </div>
        <p className="mt-16 text-xs text-white/35">© {new Date().getFullYear()} Ekant Vashishth</p>
      </section>
    </main>
  );
};

export default MobilePortfolio;