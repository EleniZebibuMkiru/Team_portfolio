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
      <section id="home" className="mx-auto flex min-h-screen w-full max-w-344 flex-col px-4 pb-6 pt-32 sm:px-10 sm:pt-32 lg:px-16 lg:pt-36">
        {/* Home header and navigation */}
        <header className="fixed inset-x-0 top-0 z-50 overflow-hidden border-b border-slate-200/80 bg-white px-4 py-4 shadow-[0_24px_70px_-38px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(9,6,18,0.96),rgba(20,16,35,0.92))] sm:px-10 lg:px-16">
          <div className="absolute inset-0 bg-transparent dark:bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_35%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_30%)]" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-4 lg:justify-start">
              <div className="flex flex-col items-start">
                <div className="flex items-center text-3xl font-black uppercase tracking-[0.22em] sm:text-5xl sm:tracking-[0.34em]">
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
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-300 sm:text-sm sm:tracking-[0.3em]">
                  Software Solutions
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 lg:items-end">
              <div className="flex flex-wrap items-center gap-2 rounded-3xl border border-slate-200/90 bg-white p-2 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-slate-950/75 sm:rounded-full sm:p-1">
                {[
                  ["Home", "#home"],
                  ["Services", "#services"],
                  ["Our Work", "#work"],
                  ["About", "#about"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-full px-3 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 hover:text-slate-950 sm:px-4.5 sm:text-sm dark:text-slate-200 dark:hover:bg-slate-100 dark:hover:text-slate-950"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-12px_rgba(15,23,42,0.28)] transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-[0_14px_28px_-10px_rgba(59,130,246,0.4)] sm:px-4.5 sm:text-sm dark:bg-[linear-gradient(135deg,#7c3aed,#0f172a)]"
                >
                  Get Started
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 justify-start lg:justify-end">
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:bg-white sm:px-5 sm:py-2.5 sm:text-sm dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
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
        <div className="mx-auto flex w-full flex-1 flex-col items-center justify-center py-14 sm:py-20 lg:py-32">
			  <div className="flex w-full flex-col-reverse items-center gap-10 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
              <div className="max-w-175 px-1 sm:px-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-(--card-border) bg-(--card-bg) px-4 py-2 text-xs font-medium text-(--muted-strong) shadow-sm sm:px-5 sm:py-2.5 sm:text-base">
				 <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
				 Premier Software Solution Provider in Addis Ababa
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:mt-8 sm:text-6xl lg:text-8xl">
                Innovative Software, Unified Team
                </h1>
                <p className="mt-5 max-w-160 text-base leading-8 text-(--muted-strong) mx-auto lg:mx-0 sm:mt-8 sm:text-xl">
                We build scalable applications that drive growth and deliver exceptional user experiences. From concept to launch, we are your technology partners.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:justify-center lg:justify-start">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-8 py-4 text-base font-semibold text-(--card-bg) transition hover:-translate-y-0.5 hover:shadow-lg sm:px-10 sm:text-lg">
                  Get in Touch
                </a>
                <a href="#work" className="inline-flex items-center justify-center gap-2 rounded-full border border-(--card-border) bg-(--card-bg) px-8 py-4 text-base font-medium text-foreground transition hover:-translate-y-0.5 hover:bg-(--card-bg-hover) sm:px-10 sm:text-lg">
                  Explore Our Work <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
                </div>
            </div>

              <div className="relative h-56 w-full max-w-88 sm:h-72 sm:max-w-120 lg:h-110 lg:w-165">
                <div className="absolute inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85),rgba(59,130,246,0.28)_38%,rgba(168,85,247,0.2)_58%,rgba(34,197,94,0.1)_68%,transparent_78%)] blur-3xl transition-opacity duration-700" />
                <div className="absolute inset-12 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),rgba(168,85,247,0.14),transparent_72%)] opacity-90 blur-2xl transition-opacity duration-700" />
                <Image src="/tg.png" alt="TEKY logo" fill priority className="object-contain drop-shadow-[0_0_36px_rgba(59,130,246,0.65)]" />
              </div>
          </div>
          </div>

        {/* Services section */}
        <section id="services" className="border-t border-(--card-border) py-20 sm:py-32 lg:py-40">
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 lg:mb-20">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Our Services</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">End-to-End Solutions</h2>
            <p className="mt-5 text-base text-(--muted-strong) sm:mt-6 sm:text-lg">We tailor our services to meet your unique project requirements and achieve your business objectives.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 sm:gap-8">
            {[
              { icon: PanelsTopLeft, title: "Web Application Development", description: "Scalable, secure web apps using modern frameworks." },
              { icon: Code, title: "Custom Software Development", description: "Tailored software built to address specific needs." },
              { icon: Layers3, title: "API Integration & Development", description: "Connecting systems and extending functionality seamlessly." },
            ].map((service, i) => (
              <div key={i} className="flex flex-col gap-5 rounded-3xl border border-(--card-border) bg-(--card-bg) p-6 transition hover:shadow-lg hover:border-(--muted-strong)/20 sm:gap-6 sm:p-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-(--card-bg-hover) text-(--muted-strong) sm:h-16 sm:w-16">
                  <service.icon className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{service.title}</h3>
                <p className="flex-1 text-sm text-(--muted-strong) sm:text-base">{service.description}</p>
                <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-medium text-(--muted-strong) hover:text-foreground sm:text-base">
                  Learn More <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* About section */}
        <section id="about" className="border-t border-(--card-border) py-20 sm:py-32 lg:py-40">
          <div className="mx-auto grid max-w-6xl gap-8 px-1 lg:grid-cols-[1.05fr_0.95fr] lg:items-start sm:gap-12 sm:px-0">
            <div className="rounded-4xl border border-(--card-border) bg-(--card-bg) p-6 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.28)] sm:p-10 lg:p-12">
              <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">About TEKY</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-foreground sm:text-6xl">
                Your Vision, Our Code.
              </h2>
              <div className="mt-5 max-w-2xl text-base leading-7 text-(--muted-strong) sm:mt-6 sm:text-lg sm:leading-8">
                <p>
                  At TEKY Software Solution, we turn ambitious ideas into scalable digital products through clean code, smart design, and a partnership-first approach.
                </p>
                <p className="mt-4">
                  We work closely with our clients to build practical, modern solutions that feel simple to use and strong enough to grow with the business.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6">
              {[
                ["Unique Perspective", "Fresh ideas, clear purpose."],
                ["Clean Code", "Built to scale and last."],
                ["Innovative Design", "Modern and intuitive interfaces."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-4xl border border-(--card-border) bg-white/70 p-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.22)] dark:bg-slate-950/30 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--muted) sm:text-sm">{title}</p>
                  <p className="mt-3 text-sm leading-6 text-(--muted-strong) sm:text-base sm:leading-7">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work section */}
        <section id="work" className="border-t border-(--card-border) py-20 sm:py-32 lg:py-40">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:mb-20">
            <div className="max-w-3xl">
              <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Featured Projects</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Innovation in Action</h2>
            </div>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-8 py-4 text-base font-semibold text-(--card-bg) transition hover:-translate-y-0.5 sm:px-10 sm:text-lg">
              Start Your Project
            </a>
          </div>
          <div className="mb-10 rounded-4xl border border-(--card-border) bg-(--card-bg) px-5 py-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.2)] sm:mb-14 sm:px-8 sm:py-6">
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-(--muted)">Our Work</p>
            <p className="mt-3 max-w-3xl text-base leading-7 text-(--muted-strong) sm:text-lg sm:leading-8">
              We are currently working on different projects across web and mobile, creating practical solutions that solve real business needs and keep evolving with our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 sm:gap-12">
            {projects.map((project, i) => (
              <article key={i} className="group relative flex flex-col gap-5 rounded-3xl border border-(--card-border) bg-(--card-bg) p-6 transition hover:shadow-xl hover:border-(--muted-strong)/30 overflow-hidden sm:gap-6 sm:p-10">
                {project.image ? (
                  <div className="overflow-hidden rounded-2xl border border-(--card-border) bg-slate-950/5">
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={1280}
                      height={720}
                      className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.02] sm:h-56"
                    />
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">{project.name}</h3>
                  <span className="rounded-full bg-(--card-bg-hover) px-3 py-1.5 text-xs font-medium text-(--muted-strong) sm:px-4 sm:text-sm">{project.category}</span>
                </div>
                <p className="max-w-150 flex-1 text-sm text-(--muted-strong) sm:text-lg">{project.description}</p>
                <a
                  href={project.href}
                  target={project.href.startsWith("http") ? "_blank" : undefined}
                  rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-700 sm:text-base dark:text-sky-300 dark:hover:text-sky-200"
                >
                  View Project <ExternalLink className="h-4 w-4" />
                </a>
                <div className="absolute inset-0 -z-10 bg-linear-to-br from-(--card-glow) to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              </article>
            ))}
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="border-t border-(--card-border) py-20 sm:py-32 lg:py-40">
          <div className="flex flex-col gap-10 rounded-4xl border border-(--card-border) bg-(--card-bg) p-6 shadow-[0_30px_90px_-20px_rgba(15,23,42,0.3)] lg:flex-row lg:items-center lg:justify-between lg:p-16 sm:gap-12 sm:p-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Ready to transform your ideas?</h2>
              <p className="mt-6 text-base text-(--muted-strong) sm:mt-8 sm:text-xl">Connect with us to discuss your project requirements. Let's build something exceptional together.</p>
              <div className="mt-10 flex flex-col gap-4 text-sm text-(--muted-strong) sm:mt-12 sm:gap-6 sm:text-base">
                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-(--muted) sm:h-6 sm:w-6" />
                  <a href="https://maps.google.com/?q=Bole, Addis Ababa, Ethiopia" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    Sub-City: Bole, Addis Ababa, Ethiopia
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-(--muted) sm:h-6 sm:w-6" />
                  <a
                    href="mailto:tekysolutionss@gmail.com"
                    className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30"
                  >
                    tekysolutionss@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Send className="h-5 w-5 text-(--muted) sm:h-6 sm:w-6" />
                  <a href="https://t.me/Elu85" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">@Elu85</a>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-(--muted) text-[10px] font-bold text-(--card-bg) sm:h-6 sm:w-6 sm:text-xs">P</span>
                  <a href="tel:+251965471115" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    +251965471115
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-(--muted) text-[10px] font-bold text-(--card-bg) sm:h-6 sm:w-6 sm:text-xs">P</span>
                  <a href="tel:+251963781330" className="inline-flex items-center rounded-full border border-(--card-border) bg-white/80 px-4 py-2 font-medium text-(--muted-strong) transition hover:-translate-y-0.5 hover:border-(--muted-strong)/30 hover:text-foreground dark:bg-slate-950/30">
                    +251963781330
                  </a>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 max-w-120 flex flex-col gap-4 sm:gap-6">
              <input name="name" type="text" placeholder="Your Name" className="w-full rounded-full border border-(--card-border) bg-(--card-bg-hover) px-5 py-4 text-sm placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0 sm:px-6 sm:text-base" />
              <input name="email" type="email" placeholder="Email Address" className="w-full rounded-full border border-(--card-border) bg-(--card-bg-hover) px-5 py-4 text-sm placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0 sm:px-6 sm:text-base" />
              <textarea name="message" placeholder="Tell us about your project..." rows={5} className="w-full rounded-3xl border border-(--card-border) bg-(--card-bg-hover) px-5 py-4 text-sm placeholder:text-(--muted) focus:border-(--muted-strong) focus:ring-0 resize-none sm:px-6 sm:py-5 sm:text-base"></textarea>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-(--muted-strong) px-8 py-4 text-base font-semibold text-(--card-bg) transition hover:-translate-y-0.5 sm:px-10 sm:text-lg">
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