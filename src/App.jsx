import { useEffect, useState } from 'react'

const projects = [
  {
    number: '01',
    category: 'WEB APP',
    title: 'Focus Dashboard',
    description: 'A clear, friendly dashboard for keeping projects and daily priorities in view.',
    tags: ['React', 'UI Design'],
    preview: 'dashboard',
  },
  {
    number: '02',
    category: 'E-COMMERCE',
    title: 'Everyday Goods',
    description: 'A lightweight storefront that makes discovering good products feel effortless.',
    tags: ['Responsive', 'Frontend'],
    preview: 'store',
  },
  {
    number: '03',
    category: 'PRODUCTIVITY',
    title: 'Little Notes',
    description: 'A minimal space to collect thoughts, organize ideas, and get back to creating.',
    tags: ['JavaScript', 'Product'],
    preview: 'notes',
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 16 16">
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2.5v2.2m0 14.6v2.2M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M2.5 12h2.2m14.6 0h2.2M4.7 19.3l1.6-1.6m11.4-11.4 1.6-1.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  )
}

function ProjectPreview({ type }) {
  if (type === 'dashboard') {
    return (
      <div className="flex h-48 gap-3 rounded-xl bg-[#eef0ff] p-4 transition-colors sm:h-56 dark:bg-[#1a1f36]">
        <div className="w-10 rounded-lg bg-white/80 p-2 dark:bg-slate-800/80">
          <div className="mb-4 h-5 w-5 rounded-md bg-indigo-500" />
          <div className="space-y-2">
            <div className="h-1.5 rounded bg-indigo-200 dark:bg-indigo-400/50" />
            <div className="h-1.5 rounded bg-slate-200 dark:bg-slate-600" />
            <div className="h-1.5 rounded bg-slate-200 dark:bg-slate-600" />
          </div>
        </div>
        <div className="flex-1 rounded-lg bg-white p-3 dark:bg-slate-900">
          <div className="h-2 w-20 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-10 rounded-md bg-indigo-50 dark:bg-indigo-500/15" />
            <div className="h-10 rounded-md bg-sky-50 dark:bg-sky-500/15" />
            <div className="h-10 rounded-md bg-amber-50 dark:bg-amber-500/15" />
          </div>
          <div className="mt-3 flex h-16 items-end gap-2 rounded-md bg-slate-50 px-3 pt-3 dark:bg-slate-800/60">
            <div className="h-5 flex-1 rounded-t bg-indigo-200 dark:bg-indigo-400/40" />
            <div className="h-8 flex-1 rounded-t bg-indigo-300 dark:bg-indigo-400/60" />
            <div className="h-6 flex-1 rounded-t bg-indigo-200 dark:bg-indigo-400/40" />
            <div className="h-10 flex-1 rounded-t bg-indigo-500 dark:bg-indigo-400" />
            <div className="h-7 flex-1 rounded-t bg-indigo-300 dark:bg-indigo-400/60" />
          </div>
        </div>
      </div>
    )
  }

  if (type === 'store') {
    return (
      <div className="h-48 rounded-xl bg-[#f8eee5] p-4 transition-colors sm:h-56 dark:bg-[#2a221d]">
        <div className="flex items-center justify-between">
          <div className="h-2 w-16 rounded bg-slate-800/70 dark:bg-amber-100/70" />
          <div className="flex gap-2">
            <div className="h-1.5 w-8 rounded bg-slate-400/50 dark:bg-amber-200/40" />
            <div className="h-1.5 w-8 rounded bg-slate-400/50 dark:bg-amber-200/40" />
          </div>
        </div>
        <div className="mt-4 grid h-36 grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#d8b49a] dark:bg-[#7c5840]" />
          <div className="flex flex-col justify-center rounded-lg bg-[#f3d9c4] p-3 dark:bg-[#3f3129]">
            <div className="h-2 w-16 rounded bg-slate-800/70 dark:bg-amber-100/80" />
            <div className="mt-2 h-1.5 w-20 rounded bg-slate-500/40 dark:bg-amber-200/40" />
            <div className="mt-4 h-6 w-16 rounded-full bg-slate-800 dark:bg-amber-300" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-48 rounded-xl bg-[#e8f4ed] p-4 transition-colors sm:h-56 dark:bg-[#172821]">
      <div className="mx-auto h-full max-w-52 rounded-t-2xl border-x-[5px] border-t-[5px] border-slate-800 bg-white p-3 dark:border-slate-600 dark:bg-slate-900">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="h-2 w-20 rounded bg-slate-800/70 dark:bg-emerald-200/80" />
        <div className="mt-3 space-y-2">
          <div className="h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/15" />
          <div className="h-8 rounded-lg bg-slate-50 dark:bg-slate-800" />
          <div className="h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/15" />
        </div>
        <div className="mt-3 h-6 rounded-full bg-emerald-600 dark:bg-emerald-500" />
      </div>
    </div>
  )
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    return window.localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.style.colorScheme = theme
    try {
      window.localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="overflow-hidden bg-[#f8f9fc] text-slate-900 transition-colors duration-300 dark:bg-[#0b0f1a] dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-[#f8f9fc]/90 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#0b0f1a]/85">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a className="flex items-center gap-2.5 font-bold tracking-tight" href="#home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm text-white">&lt;/&gt;</span>
            <span>dev<span className="text-indigo-600 dark:text-indigo-400">folio</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex dark:text-slate-300">
            <a className="transition hover:text-indigo-600 dark:hover:text-indigo-400" href="#work">Work</a>
            <a className="transition hover:text-indigo-600 dark:hover:text-indigo-400" href="#about">About</a>
            <a className="transition hover:text-indigo-600 dark:hover:text-indigo-400" href="#contact">Contact</a>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-white/15 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-indigo-400 dark:hover:text-amber-200"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              type="button"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <a className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-indigo-600 hover:text-indigo-600 dark:border-white/15 dark:hover:border-indigo-400 dark:hover:text-indigo-400" href="#contact">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div id="home">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              OPEN TO NEW OPPORTUNITIES
            </p>
            <h1 className="max-w-2xl text-5xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Thoughtful code.
              <span className="mt-2 block text-indigo-600 dark:text-indigo-400">Useful experiences.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              I build clean, accessible websites that make the web a little easier and more enjoyable to use.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:shadow-indigo-500/25 dark:hover:bg-indigo-400" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-slate-800" href="#about">
                A little about me
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-700 dark:text-slate-200">Working with</span>
              <span>React</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span>JavaScript</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span>Tailwind CSS</span>
            </div>
          </div>

          <div aria-label="A code editor illustration" className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-200/70 via-sky-100/70 to-violet-200/70 blur-2xl dark:from-indigo-600/25 dark:via-sky-500/15 dark:to-violet-600/25" />
            <div className="relative rotate-1 overflow-hidden rounded-2xl border border-slate-700 bg-[#111827] shadow-2xl shadow-indigo-900/15 dark:border-white/10 dark:shadow-black/50">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-slate-400">about-me.jsx</span>
                <span className="w-10" />
              </div>
              <div className="space-y-4 px-5 py-7 font-mono text-xs leading-6 text-slate-200 sm:px-8 sm:py-9 sm:text-sm">
                <p><span className="text-violet-300">const</span> <span className="text-sky-300">developer</span> = {'{'}</p>
                <p className="pl-5"><span className="text-emerald-300">focus</span>: <span className="text-amber-200">&quot;people-first web&quot;</span>,</p>
                <p className="pl-5"><span className="text-emerald-300">craft</span>: <span className="text-amber-200">&quot;design + code&quot;</span>,</p>
                <p className="pl-5"><span className="text-emerald-300">tools</span>: [</p>
                <p className="pl-10 text-amber-200">&quot;React&quot;, &quot;JavaScript&quot;,</p>
                <p className="pl-10 text-amber-200">&quot;Tailwind CSS&quot;</p>
                <p className="pl-5">],</p>
                <p className="pl-5"><span className="text-emerald-300">status</span>: <span className="text-amber-200">&quot;always learning&quot;</span></p>
                <p>{'}'}</p>
                <p className="pt-2 text-slate-400"><span className="text-violet-300">export default</span> developer<span className="animate-pulse text-indigo-300">▍</span></p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11px] text-slate-400">
                <span>✦ Made with curiosity</span>
                <span>UTF-8&nbsp;&nbsp; JavaScript</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-[#0f1526]" id="about">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-600 dark:text-indigo-400">A BIT ABOUT ME</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Good work starts with good questions.</h2>
            </div>
            <div>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                I enjoy turning ideas into approachable digital products. My process is simple: understand the people using it, keep the details intentional, and build something that works beautifully on every screen.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Thoughtful UI', 'Responsive design', 'Accessible by default', 'Always improving'].map((item) => (
                  <span className="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300" key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24" id="work">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-600 dark:text-indigo-400">SELECTED WORK</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A few things I&apos;ve been building.</h2>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">A collection of ideas brought to life</span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article className="group rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60 dark:border-white/10 dark:bg-[#111827] dark:hover:border-indigo-400/40 dark:hover:shadow-black/40" key={project.number}>
                <ProjectPreview type={project.preview} />
                <div className="px-1 pb-2 pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-indigo-600 dark:text-indigo-400">{project.category}</span>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{project.number}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
                  <div className="mt-4 flex gap-2">
                    {project.tags.map((tag) => (
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-24" id="contact">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-[#171b36] px-7 py-10 text-white sm:px-12 sm:py-14 md:flex-row md:items-center dark:border dark:border-indigo-400/20 dark:bg-gradient-to-br dark:from-[#171b36] dark:to-[#11162b]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-300">HAVE A PROJECT IN MIND?</p>
              <h2 className="mt-3 max-w-xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">Let&apos;s make something meaningful.</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">Have an idea or just want to say hello? My inbox is open.</p>
            </div>
            <a className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-indigo-100" href="mailto:hello@example.com">
              Say hello <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 transition-colors duration-300 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:text-slate-400">
          <span>© {new Date().getFullYear()} Devfolio. Built with care.</span>
          <a className="transition hover:text-indigo-600 dark:hover:text-indigo-400" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
