'use client';

import { FOOTER_LINKS } from '../../constants/footer';
import { PROJECTS } from '../../constants/projects';

const MobilePortfolio = () => {
  return (
    <main className="min-h-screen bg-black px-6 py-8 text-white">
      <header className="border-b border-white/30 pb-12">
        <p className="mb-5 text-xs uppercase tracking-[0.2em] text-white/60">Frontend engineer</p>
        <h1 className="font-serif text-5xl leading-none">Hi, I am Ekant Vashishth.</h1>
        <p className="mt-6 max-w-sm text-base text-white/70">A frontend developer by profession, a creative at heart.</p>
      </header>

      <section className="border-b border-white/30 py-10">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-white/60">Selected projects</h2>
        <div className="space-y-6">
          {PROJECTS.slice(0, 6).map((project) => (
            <a className="block border-b border-white/15 pb-5" href={project.url} key={project.title} target="_blank" rel="noreferrer">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl">{project.title}</h3>
                <span className="shrink-0 text-xs text-white/50">{project.date}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-white/65">{project.subtext}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="py-10">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-white/60">Connect</h2>
        <div className="grid grid-cols-2 gap-3">
          {FOOTER_LINKS.map((link) => (
            <a className="border border-white/30 px-4 py-3 text-sm" href={link.url} key={link.name} target={link.url.startsWith('/') ? undefined : '_blank'} rel={link.url.startsWith('/') ? undefined : 'noreferrer'}>
              {link.name}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
};

export default MobilePortfolio;