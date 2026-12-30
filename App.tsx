import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue } from "framer-motion";
import { Award, Code2, Download, Github, Linkedin, Mail, MapPin, Menu, X, Car, GraduationCap, ShieldCheck, Puzzle, BookOpen, Cpu, Phone } from "lucide-react";
import { achievements, experience, profile, projects, roles, skills, type Project } from "./data";

const nav = ["home","about","skills","experience","projects","education","certifications","contact"];
const ext = { target: "_blank", rel: "noreferrer" };

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>{children}</motion.div>;
}
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28"><Reveal><h2 className="mb-10 text-3xl md:text-5xl">{title}</h2></Reveal>{children}</section>;
}
function Socials() {
  return <div className="flex gap-3">
    <a className="ghost !p-3" href={profile.github} aria-label="GitHub" {...ext}><Github size={18}/></a>
    <a className="ghost !p-3" href={profile.linkedin} aria-label="LinkedIn" {...ext}><Linkedin size={18}/></a>
    <a className="ghost !p-3" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
  </div>;
}
const Resume = ({ cls, label }: { cls: string; label: string }) => <a className={cls} href={profile.resume} download><Download size={16}/>{label}</a>;

function Typing() {
  const [s, set] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const word = roles[s.i];
    const full = !s.del && s.n === word.length, empty = s.del && s.n === 0;
    const t = setTimeout(() => set(full ? { ...s, del: true } : empty ? { i: (s.i + 1) % roles.length, n: 0, del: false } : { ...s, n: s.n + (s.del ? -1 : 1) }), full ? 1500 : s.del ? 35 : 75);
    return () => clearTimeout(t);
  }, [s]);
  return <p className="h-9 font-display text-xl text-cyan-300 md:text-2xl"><span className="sr-only">{roles.join(", ")}</span><span aria-hidden>{roles[s.i].slice(0, s.n)}<span className="animate-pulse">|</span></span></p>;
}

function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    nav.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const links = nav.map(id => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined} className={`capitalize transition hover:text-white ${active === id ? "text-cyan-300" : ""}`}>{id}</a>);
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080810]/75 backdrop-blur-xl">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 text-sm">
      <a href="#home" className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text font-display text-2xl font-bold text-transparent">JK</a>
      <div className="hidden items-center gap-5 xl:flex">{links}<Resume cls="primary !py-2" label="Download Resume"/></div>
      <button className="xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>{open && <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden xl:hidden"><div className="flex flex-col gap-4 px-5 pb-5">{links}<Resume cls="primary" label="Download Resume"/></div></motion.div>}</AnimatePresence>
  </header>;
}

function Terminal() {
  const K = ({ c }: { c: string }) => <span className="text-violet-400">{c}</span>;
  const S = ({ c }: { c: string }) => <span className="text-cyan-300">"{c}"</span>;
  return <div className="relative">
    <div className="glass p-5 md:p-7">
      <div className="mb-4 flex items-center gap-2">{["bg-rose-400","bg-amber-300","bg-emerald-400"].map(c => <i key={c} className={`h-3 w-3 rounded-full ${c}`}/>)}<span className="ml-2 text-xs text-slate-400">Developer.java</span></div>
      <pre className="overflow-x-auto font-mono text-xs leading-7 md:text-sm"><K c="public class"/> Developer {"{"}{"\n"}  String name = <S c="Jyoti Kumari"/>;{"\n"}  String goal = <S c="Software Developer"/>;{"\n"}  <K c="int"/> batch = <span className="text-amber-200">2027</span>;{"\n\n"}  <K c="void"/> build() {"{"}{"\n"}    learn().solve().ship();{"\n"}  {"}"}{"\n"}{"}"}</pre>
    </div>
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="glass absolute -bottom-8 right-3 bg-[#11111f]/90 px-4 py-3 font-mono text-xs text-emerald-300">$ git push origin main</motion.div>
  </div>;
}

const art = { park: [Car,"from-blue-600 to-cyan-500","grid grid-cols-6 gap-2 p-4","h-14 rounded-md border-2 border-dashed border-white/35",12], learn: [BookOpen,"from-amber-500 to-violet-600","flex items-end gap-3 px-6","flex-1 rounded-t-lg bg-white/20",7], safe: [ShieldCheck,"from-fuchsia-600 to-rose-500","grid place-items-center","col-start-1 row-start-1 rounded-full border border-white/30",4] } as const;

function Card({ p, open }: { p: Project; open: () => void }) {
  const [Icon, grad, wrap, shape, count] = art[p.art];
  return <motion.article whileHover={{ y: -8 }} className="glass group flex h-full flex-col overflow-hidden">
    <div className={`relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br ${grad}`}>
      <div aria-hidden className={`absolute inset-0 ${wrap}`}>{Array.from({ length: count }, (_, i) => <i key={i} className={shape} style={p.art === "learn" ? { height: 30 + i * 18 } : p.art === "safe" ? { width: 100 + i * 55, height: 100 + i * 55 } : undefined}/>)}</div>
      <span className="relative rounded-2xl bg-black/35 p-4 backdrop-blur"><Icon size={40} className="text-white"/></span>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-6">
      <h3 className="text-xl">{p.title}</h3><ul className="list-disc space-y-1 pl-5 text-sm leading-6">{p.text.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
      <div className="mt-auto flex gap-3 text-sm"><button className="primary !px-4 !py-2" onClick={open}>View project</button>
        {p.repo && <a className="ghost !px-4 !py-2" href={p.repo} {...ext}><Github size={16}/>GitHub</a>}</div>
    </div>
  </motion.article>;
}

export default function App() {
  const [loading, setLoading] = useState(true), [sel, setSel] = useState<Project | null>(null);
  const x = useMotionValue(-600), y = useMotionValue(-600), dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    const move = (e: PointerEvent) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", move);
    return () => { clearTimeout(t); removeEventListener("pointermove", move); };
  }, [x, y]);
  useEffect(() => { if (sel) dlg.current?.showModal(); }, [sel]);

  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{loading && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-[#080810]"><span className="animate-pulse font-display text-4xl text-violet-300">JK</span></motion.div>}</AnimatePresence>
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-30 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,#8b5cf620,transparent_70%)]"/>
    <Navbar/>
    <main>
      <div className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0"/><div className="orb -left-20 top-20 h-80 w-80 bg-violet-600"/><div className="orb -right-10 bottom-10 h-80 w-80 bg-blue-600"/>
        <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-5 pb-20 pt-28 lg:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <span className="chip inline-flex items-center gap-2 !text-sm"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/>Available for opportunities</span>
            <h1 className="text-5xl font-bold leading-tight md:text-7xl">Hi, I'm Jyoti Kumari</h1>
            <Typing/>
            <p className="max-w-xl leading-7">I'm a Computer Science Engineering student passionate about software development, building responsive applications, solving technical problems and creating meaningful digital experiences.</p>
            <div className="flex flex-wrap gap-3"><Resume cls="primary" label="Download resume"/><a className="ghost" href="#projects">View my projects</a></div>
            <p className="flex items-center gap-2 text-sm"><MapPin size={16}/>Panipat, Haryana, India</p>
            <Socials/>
          </div>
          <div className="min-w-0">
  <img src="/photo.jpg" alt="Jyoti Kumari"
  className="mx-auto mt-10 mb-8 block h-auto w-64 rounded-3xl border-4 border-violet-500/60 shadow-[0_0_50px_-10px_#8b5cf6] md:w-72" />
  <Terminal/>
</div>
        </section>
      </div>

      <Section id="about" title="About Me">
        <Reveal><p className="max-w-3xl text-lg leading-8">I am a Computer Science Engineering student at Panipat Institute of Engineering and Technology, graduating in 2027. I have practical experience in mobile application development, debugging, API integration, Firebase services and IoT systems. I enjoy developing applications, troubleshooting technical issues and learning new technologies. My goal is to grow as a skilled software developer and contribute to meaningful technology solutions.</p></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{([[Code2,"Application development","Building mobile and web applications."],[Puzzle,"Problem solving","Tracing bugs to their cause and fixing them."],[Cpu,"Technology and innovation","Exploring new tools, mobile platforms and IoT."]] as const).map(([I,t,d]) => <Reveal key={t}><div className="glass h-full p-6"><I className="mb-4 text-cyan-300"/><h3 className="mb-2 text-lg">{t}</h3><p className="text-sm">{d}</p></div></Reveal>)}</div>
      </Section>

      <Section id="skills" title="Technical skills">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([group, list]) => <Reveal key={group}><div className="glass h-full p-6"><h3 className="mb-4">{group}</h3><ul className="flex flex-wrap gap-2">{list.map(([name, slug]) => <li key={name} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-3 text-sm transition hover:-translate-y-1 hover:border-cyan-300/50">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-100">{slug ? <img loading="lazy" alt="" width={20} height={20} src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${slug}/${slug}-original.svg`}/> : <Code2 size={16} className="text-violet-700"/>}</span>{name}</li>)}</ul></div></Reveal>)}</div>
      </Section>

      <Section id="experience" title="Professional experience">
        <ol className="space-y-8 border-l border-violet-500/40 pl-6 md:pl-10">{experience.map(e => <li key={e.role} className="relative"><i className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee] md:-left-[47px]"/><Reveal><div className="glass p-6 md:p-8"><h3 className="text-xl">{e.role}</h3><p className="text-violet-300">{e.org}</p><p className="mb-4 text-sm text-slate-400">{e.date}</p><ul className="list-disc space-y-1 pl-5 text-sm leading-6">{e.points.map(t => <li key={t}>{t}</li>)}</ul></div></Reveal></li>)}</ol>
      </Section>

      <Section id="projects" title="Featured Projects">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map(p => <Reveal key={p.title}><Card p={p} open={() => setSel(p)}/></Reveal>)}</div>
      </Section>

      <Section id="education" title="Education">
        <Reveal><div className="glass p-8"><GraduationCap className="mb-4 text-cyan-300" size={36}/><h3 className="text-2xl">Panipat Institute of Engineering and Technology (PIET)</h3><p className="mt-2 text-violet-300">Bachelor of Technology, Computer Science Engineering</p><p>July 2023 – July 2027, Panipat, Haryana, India</p><p>Affiliated with Kurukshetra University</p><span className="chip mt-4 inline-block">2027 Graduate</span></div></Reveal>
      </Section>

      <Section id="certifications" title="Certifications and Achievements">
        <ul className="grid gap-4 md:grid-cols-2">{achievements.map(([t, d]) => <li key={t} className="glass flex gap-4 p-5"><Award className="shrink-0 text-violet-300"/><div><h3>{t}</h3><p className="mt-1 text-sm">{d}</p></div></li>)}</ul>
      </Section>

      <Section id="contact" title="Let's Connect & Build Something Amazing">
        <Reveal><div className="glass bg-gradient-to-br from-violet-600/15 to-cyan-500/10 p-8 md:p-12"><p className="max-w-2xl text-lg">I'm always excited to connect with developers, explore new opportunities and work on innovative technology projects.</p>
          <p className="mt-6 font-semibold text-white">Jyoti Kumari</p><a href="tel:+916201761581" className="mt-2 flex items-center gap-2"><Phone size={18}/>+91 6201761581</a><p className="mt-2 flex items-center gap-2 break-all"><Mail size={18}/>{profile.email}</p><p className="mt-2 flex items-center gap-2"><MapPin size={18}/>Panipat, Haryana, India</p>
          <div className="mt-8 flex flex-wrap gap-3"><a className="primary" href={`mailto:${profile.email}`}><Mail size={16}/>Email me</a><a className="ghost" href={profile.linkedin} {...ext}><Linkedin size={16}/>Connect on LinkedIn</a><a className="ghost" href={profile.github} {...ext}><Github size={16}/>GitHub profile</a></div></div></Reveal>
      </Section>
    </main>
    <footer className="border-t border-white/10 px-5 py-10"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5"><div><p className="font-display text-xl text-white"><b className="mr-2 text-violet-400">JK</b>Jyoti Kumari</p><p className="text-sm">Designed & Developed with passion. Copyright © 2026 Jyoti Kumari</p></div><Socials/></div></footer>
    {sel && <dialog ref={dlg} onClose={() => setSel(null)} className="w-[min(92vw,32rem)] rounded-2xl border border-white/15 bg-[#11111f] p-7 text-slate-300 backdrop:bg-black/70">
      <h3 className="text-2xl">{sel.title}</h3><div className="my-4"><ul className="list-disc space-y-1 pl-5 text-sm leading-6">{sel.text.map(t => <li key={t}>{t}</li>)}</ul></div><div className="flex flex-wrap gap-2">{sel.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
      <div className="mt-6 flex gap-3">{sel.live && <a className="primary" href={sel.live} {...ext}>Open live site</a>}<button className="ghost" onClick={() => dlg.current?.close()}>Close</button></div></dialog>}
  </MotionConfig>;
}
