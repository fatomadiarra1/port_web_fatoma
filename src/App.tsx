import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Code2, Download, History, Mail, ShieldCheck, User } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from './data/profile';
import ContactForm from './components/ContactForm';

const NAV = [
  { id: 'apropos', label: 'À propos' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

function Section({ id, icon, title, children }: { id: string; icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <h2 className="mb-10 flex items-center gap-3 font-serif text-3xl text-white">
        <span className="text-cyan">{icon}</span>{title}
      </h2>
      {children}
    </section>
  );
}

export default function App() {
  const reduce = useReducedMotion();
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-night/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Navigation principale">
          <a href="#top" className="font-serif text-lg text-white">{profile.name}</a>
          <ul className="flex gap-4 text-sm text-slate-300 sm:gap-6">
            {NAV.map((n) => (
              <li key={n.id} className={n.id === 'contact' ? '' : 'hidden sm:block'}>
                <a href={`#${n.id}`} className="transition hover:text-cyan">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-12 pt-24 sm:pt-32">
          <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 px-3 py-1 text-xs uppercase tracking-widest text-cyan">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Portfolio professionnel
            </p>
            <h1 className="font-serif text-4xl text-white sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 bg-gradient-to-r from-electric to-cyan bg-clip-text text-xl font-medium text-transparent sm:text-2xl">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">{profile.tagline}</p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3 font-medium text-white transition hover:bg-blue-500">
              <Mail className="h-4 w-4" aria-hidden /> Me contacter
            </a>
            <a href={profile.cvUrl} download className="glass glass-hover mt-8 ml-3 inline-flex items-center gap-2 px-6 py-3 font-medium text-white">
              <Download className="h-4 w-4" aria-hidden /> Télécharger mon CV
            </a>
          </motion.div>
        </section>

        <Section id="apropos" icon={<User aria-hidden />} title="À propos">
          <div className="glass max-w-3xl space-y-4 p-8 leading-relaxed">
            {profile.about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Section>

        <Section id="parcours" icon={<History aria-hidden />} title="Parcours">
          <ol className="relative max-w-3xl space-y-8 border-l border-cyan/30 pl-8">
            {profile.experiences.map((x) => (
              <li key={`${x.period}-${x.role}`} className="relative">
                <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full bg-cyan" aria-hidden />
                <p className="text-sm text-cyan">{x.period}</p>
                <h3 className="font-semibold text-white">{x.role} · {x.org}</h3>
                <p className="mt-1 text-slate-300">{x.summary}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="competences" icon={<Code2 aria-hidden />} title="Compétences">
          <div className="grid gap-6 md:grid-cols-3">
            {profile.skills.map((s) => (
              <div key={s.group} className="glass glass-hover p-6">
                <h3 className="mb-4 font-semibold text-white">{s.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((i) => <li key={i} className="rounded-full bg-electric/20 px-3 py-1 text-sm text-cyan">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projets" icon={<Briefcase aria-hidden />} title="Projets & expériences">
          <div className="grid gap-6 md:grid-cols-3">
            {profile.projects.map((p) => (
              <article key={p.title} className="glass glass-hover p-6">
                <h3 className="mb-2 font-semibold text-white">{p.title}</h3>
                <p className="mb-4 text-sm text-slate-300">{p.description}</p>
                <ul className="flex flex-wrap gap-2 text-xs text-cyan">
                  {p.tags.map((t) => <li key={t} className="rounded border border-cyan/30 px-2 py-0.5">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" icon={<Award aria-hidden />} title="Certifications">
          <ul className="grid gap-6 md:grid-cols-3">
            {profile.certifications.map((c) => (
              <li key={c.name} className="glass glass-hover p-6">
                <Award className="mb-3 h-6 w-6 text-cyan" aria-hidden />
                <h3 className="font-semibold text-white">{c.name}</h3>
                <p className="text-sm text-slate-300">{c.issuer} · {c.year}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" icon={<Mail aria-hidden />} title="Contact">
          <div className="max-w-xl"><ContactForm /></div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
      </footer>
    </>
  );
}
