"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Mail, MapPin, PanelsTopLeft, MoonStar, Sparkles, SunMedium, Code, Layers3, Send } from "lucide-react";

const teamMembers = [
  { name: "Avery Chen", role: "Product design and frontend direction" },
  { name: "Jordan Lee", role: "Full-stack engineering and systems thinking" },
  { name: "Mina Patel", role: "Brand strategy, content, and client communication" },
];

const techStack = [
  { name: "Next.js", icon: "/tech/nextjs.svg" },
  { name: "React", icon: "/tech/react.svg" },
  { name: "TypeScript", icon: "/tech/typescript.svg" },
  { name: "Tailwind CSS", icon: "/tech/tailwindcss.svg" },
  { name: "Framer Motion", icon: "/tech/framer.svg" },
  { name: "Node.js", icon: "/tech/nodejs.svg" },
];

const projects = [
  {
    name: "Lift Taxi",
    description:
        "Clean, affordable rides in Dire Dawa, Ethiopia.",
    category: "Mobile App",
    href: "https://lift-ev.com/",
      image: "/image1.png",
  },
  {
    name: "Aket Traditional E-QuB",
    description:
        "Simple E-QuB management for easier saving and coordination.",
    category: "Android App",
    href: "https://play.google.com/store/apps/details?id=com.hexlabs.aketraditionalequb",
      image: "/image2.png",
  },
   {
      name: "Little Ethiopia Sales Portal",
      description:
        "A modern sales portal for managing listings, customers, and business workflows in one place.",
    category: "Web Portal",
    href: "https://little-ethiopia-sales-portal.vercel.app/",
      image: "/image.png",
   },
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("teky-theme");
    const initialTheme = savedTheme === "dark" ? "dark" : "light";

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("teky-theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
     event.preventDefault();

     const form = event.currentTarget;
     const formData = new FormData(form);

     try {
      const response = await fetch("https://formspree.io/f/mzdkngob", {
         method: "POST",
         headers: {
           Accept: "application/json",
         },
         body: formData,
       });

       if (!response.ok) {
         throw new Error("Form submission failed");
       }

       form.reset();
       setFormStatus({ type: "success", text: "Message sent successfully." });
     } catch {
       setFormStatus({ type: "error", text: "Message could not be sent. Please try again." });
     }
   }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground transition-colors duration-500">
      {/* Page background layers */}
      <div className="absolute inset-0 -z-10 bg-(--page-bg) transition-colors duration-500" />
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-(--page-glow) blur-3xl transition-colors duration-500" />

      {/* Home section */}
      <section id="home" className="mx-auto flex min-h-screen w-full max-w-344 flex-col px-6 pb-6 pt-28 sm:px-10 sm:pt-32 lg:px-16 lg:pt-36">
        {/* Home header and navigation */}
        <header className="fixed inset-x-0 top-0 z-50 overflow-hidden border-b border-slate-200/80 bg-white px-6 py-4 shadow-[0_24px_70px_-38px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(9,6,18,0.96),rgba(20,16,35,0.92))] sm:px-10 lg:px-16">
          <div className="absolute inset-0 bg-transparent dark:bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_35%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_30%)]" />
          <div className="relative flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-start">
                <div className="flex items-center text-4xl font-black uppercase tracking-[0.34em] sm:text-5xl">
                  {['T', 'E', 'K', 'Y'].map((letter, index) => (
                    <span
                      key={letter}
                      className="inline-block bg-[linear-gradient(90deg,#38bdf8,#a855f7,#22c55e,#38bdf8)] bg-size-[300%_100%] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(56,189,248,0.82)] animate-[teky-letter_2.6s_ease-in-out_infinite] dark:drop-shadow-[0_0_18px_rgba(168,85,247,0.75)]"
                      style={{ animationDelay: `${index * 0.18}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
                  Software Solutions
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 xl:items-end">
              <div className="flex flex-wrap items-center gap-2 rounded-full border border-slate-200/90 bg-white p-1 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-slate-950/75">
                {[
                  ["Home", "#home"],
                  ["Services", "#services"],
                  ["Our Work", "#work"],
                  ["About", "#about"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-full px-4.5 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-100 dark:hover:text-slate-950"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="rounded-full bg-slate-900 px-4.5 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(15,23,42,0.28)] transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-[0_14px_28px_-10px_rgba(59,130,246,0.4)] dark:bg-[linear-gradient(135deg,#7c3aed,#0f172a)]"
                >
                  Get Started
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                  {isDark ? "Light" : "Dark"}
                </button>
                <div className="hidden items-center gap-2 rounded-full border border-dashed border-slate-300/80 bg-white/70 px-3.5 py-2 text-xs font-medium tracking-[0.2em] text-slate-500 dark:border-white/10 dark:bg-slate-950/35 dark:text-slate-400 sm:inline-flex">
                  BOLD DESIGN / SMART BUILD / CLEAN DELIVERY
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Home hero */}
        <div className="mx-auto flex w-full flex-1 flex-col items-center justify-center py-20 sm:py-28 lg:py-32">
          <div className="flex w-full flex-col-reverse items-center gap-12 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
              <div className="max-w-175">
                <div className="inline-flex items-center gap-2 rounded-full border border-(--card-border) bg-(--card-bg) px-5 py-2.5 text-base font-medium text-(--muted-strong) shadow-sm">
                <Sparkles className="h-5 w-5" />
                Premier Software Solution Provider in Addis Ababa
                </div>

                <h1 className="mt-8 text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                Innovative Software, Unified Team
                </h1>
                <p className="mt-8 max-w-160 text-xl text-(--muted-strong) mx-auto lg:mx-0">
                We build scalable applications that drive growth and deliver exceptional user experiences. From concept to launch, we are your technology partners.
                </p>
                <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-10 py-4 text-lg font-semibold text-(--card-bg) transition hover:-translate-y-0.5 hover:shadow-lg">
                  Get in Touch
                </a>
                <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full border border-(--card-border) bg-(--card-bg) px-10 py-4 text-lg font-medium text-foreground transition hover:-translate-y-0.5 hover:bg-(--card-bg-hover)">
                  Explore Our Work <ArrowRight className="h-5 w-5" />
                </a>
                </div>
            </div>

              <div className="relative h-72 w-105 max-w-full sm:h-96 sm:w-130 lg:h-110 lg:w-165">
                <div className="absolute inset-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85),rgba(59,130,246,0.28)_38%,rgba(168,85,247,0.2)_58%,rgba(34,197,94,0.1)_68%,transparent_78%)] blur-3xl transition-opacity duration-700" />
                <div className="absolute inset-16 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),rgba(168,85,247,0.14),transparent_72%)] opacity-90 blur-2xl transition-opacity duration-700" />
                <Image src="/tg.png" alt="TEKY logo" fill priority className="object-contain drop-shadow-[0_0_36px_rgba(59,130,246,0.65)]" />
              </div>
          </div>
          </div>

        {/* Services section */}
        <section id="services" className="py-24 sm:py-32 lg:py-40 border-t border-(--card-border)">
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Our Services</p>
            <h2 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">End-to-End Solutions</h2>
            <p className="mt-6 text-lg text-(--muted-strong)">We tailor our services to meet your unique project requirements and achieve your business objectives.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: PanelsTopLeft, title: "Web Application Development", description: "Scalable, secure web apps using modern frameworks." },
              { icon: Code, title: "Custom Software Development", description: "Tailored software built to address specific needs." },
              { icon: Layers3, title: "API Integration & Development", description: "Connecting systems and extending functionality seamlessly." },
            ].map((service, i) => (
              <div key={i} className="flex flex-col gap-6 rounded-3xl border border-(--card-border) bg-(--card-bg) p-8 transition hover:shadow-lg hover:border-(--muted-strong)/20">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-(--card-bg-hover) text-(--muted-strong)">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{service.title}</h3>
                <p className="text-base text-(--muted-strong) flex-1">{service.description}</p>
                <a href="#contact" className="inline-flex items-center gap-1.5 text-base font-medium text-(--muted-strong) hover:text-foreground">
                  Learn More <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* About section */}
        <section id="about" className="border-t border-(--card-border) py-24 sm:py-32 lg:py-40">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="rounded-4xl border border-(--card-border) bg-(--card-bg) p-8 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.28)] sm:p-10 lg:p-12">
              <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">About TEKY</p>
              <h2 className="mt-4 max-w-3xl text-5xl font-black tracking-tight text-foreground sm:text-6xl">
                Your Vision, Our Code.
              </h2>
              <div className="mt-6 max-w-2xl text-lg leading-8 text-(--muted-strong)">
                <p>
                  At TEKY Software Solution, we turn ambitious ideas into scalable digital products through clean code, smart design, and a partnership-first approach.
                </p>
                <p className="mt-4">
                  We work closely with our clients to build practical, modern solutions that feel simple to use and strong enough to grow with the business.
                </p>
              </div>
            </div>

            <div className="grid gap-6">
              {[
                ["Unique Perspective", "Fresh ideas, clear purpose."],
                ["Clean Code", "Built to scale and last."],
                ["Innovative Design", "Modern and intuitive interfaces."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-4xl border border-(--card-border) bg-white/70 p-6 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.22)] dark:bg-slate-950/30">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-(--muted)">{title}</p>
                  <p className="mt-3 text-base leading-7 text-(--muted-strong)">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work section */}
        <section id="work" className="py-24 sm:py-32 lg:py-40 border-t border-(--card-border)">
          <div className="flex flex-col gap-8 mb-16 lg:flex-row lg:items-end lg:justify-between lg:mb-20">
            <div className="max-w-3xl">
              <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Featured Projects</p>
              <h2 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">Innovation in Action</h2>
            </div>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-10 py-4 text-lg font-semibold text-(--card-bg) transition hover:-translate-y-0.5">
              Start Your Project
            </a>
          </div>
          <div className="mb-14 rounded-4xl border border-(--card-border) bg-(--card-bg) px-8 py-6 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.2)]">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Our Work</p>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-(--muted-strong)">
              We are currently working on different projects across web and mobile, creating practical solutions that solve real business needs and keep evolving with our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {projects.map((project, i) => (
              <article key={i} className="group relative flex flex-col gap-6 rounded-3xl border border-(--card-border) bg-(--card-bg) p-10 transition hover:shadow-xl hover:border-(--muted-strong)/30 overflow-hidden">
                {project.image ? (
                  <div className="overflow-hidden rounded-2xl border border-(--card-border) bg-slate-950/5">
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={1280}
                      height={720}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-3xl font-semibold text-foreground">{project.name}</h3>
                  <span className="text-sm font-medium text-(--muted-strong) bg-(--card-bg-hover) px-4 py-1.5 rounded-full">{project.category}</span>
                </div>
                <p className="text-lg text-(--muted-strong) flex-1 max-w-150">{project.description}</p>
                <a
                  href={project.href}
                  target={project.href.startsWith("http") ? "_blank" : undefined}
                  rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-base font-semibold text-sky-600 transition hover:text-sky-700 dark:text-sky-300 dark:hover:text-sky-200"
                >
                  View Project <ExternalLink className="h-4 w-4" />
                </a>
                <div className="absolute inset-0 -z-10 bg-linear-to-br from-(--card-glow) to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              </article>
            ))}
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="py-24 sm:py-32 lg:py-40 border-t border-(--card-border)">
          <div className="flex flex-col gap-12 rounded-4xl border border-(--card-border) bg-(--card-bg) p-12 shadow-[0_30px_90px_-20px_rgba(15,23,42,0.3)] lg:flex-row lg:items-center lg:justify-between lg:p-16">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">Ready to transform your ideas?</h2>
              <p className="mt-8 text-xl text-(--muted-strong)">Connect with us to discuss your project requirements. Let's build something exceptional together.</p>
              <div className="mt-12 flex flex-col gap-6 text-base text-(--muted-strong)">
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-(--muted)" />
                  <a href="https://maps.google.com/?q=Bole, Addis Ababa, Ethiopia" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    Sub-City: Bole, Addis Ababa, Ethiopia
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-(--muted)" />
                  <a
                    href="mailto:tekysolutionss@gmail.com"
                    className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30"
                  >
                    tekysolutionss@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Send className="h-6 w-6 text-(--muted)" />
                  <a href="https://t.me/Elu85" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">@Elu85</a>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-(--muted) text-xs font-bold text-(--card-bg)">P</span>
                  <a href="tel:+251965471115" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    +251965471115
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-(--muted) text-xs font-bold text-(--card-bg)">P</span>
                  <a href="tel:+251963781330" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    +251963781330
                  </a>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 max-w-120 flex flex-col gap-6">
              <input name="name" type="text" placeholder="Your Name" className="w-full rounded-full border border-(--card-border) bg-(--card-bg-hover) px-6 py-4 text-base placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0" />
              <input name="email" type="email" placeholder="Email Address" className="w-full rounded-full border border-(--card-border) bg-(--card-bg-hover) px-6 py-4 text-base placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0" />
              <textarea name="message" placeholder="Tell us about your project..." rows={5} className="w-full rounded-3xl border border-(--card-border) bg-(--card-bg-hover) px-6 py-5 text-base placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0 resize-none"></textarea>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-10 py-4 text-lg font-semibold text-(--card-bg) transition hover:-translate-y-0.5">
                Send Message
              </button>
              {formStatus ? (
                <p
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${
                    formStatus.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                  }`}
                >
                  {formStatus.text}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-344 px-6 py-12 sm:px-10 lg:px-16 border-t border-(--card-border) bg-(--card-bg)">
        <div className="pt-10 border-t border-(--card-border) text-center text-sm text-(--muted)">
          &copy; {new Date().getFullYear()} TEKY Software Solutions. All rights reserved.
        </div>
      </footer>
    </main>
  );
}