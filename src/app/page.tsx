 
"use client";

import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(true);

  const projects = [
    {
      number: "01",
      title: "AI Smart Study Assistant",
      description:
        "An AI-powered learning companion designed to help students with questions, quizzes and study planning.",
      tech: "Python • Kivy • Flask • AI",
      status: "In Development",
    },
    {
      number: "02",
      title: "Home Service Marketplace",
      description:
        "A web platform connecting customers with professional home service providers.",
      tech: "Next.js • TypeScript • Prisma • MySQL",
      status: "In Development",
    },
  ];

  const skills = [
    "Python", "C++", "JavaScript", "TypeScript",
    "React", "Next.js", "HTML", "CSS", "SQL",
  ];

  const bg = dark ? "bg-[#080812] text-white" : "bg-slate-50 text-slate-900";
  const card = dark
    ? "bg-white/[0.04] border-white/10"
    : "bg-white border-slate-200 shadow-sm";
  const muted = dark ? "text-slate-400" : "text-slate-600";

  return (
    <main className={`${bg} min-h-screen transition-colors duration-500`}>
      <nav className={`sticky top-0 z-50 border-b backdrop-blur-xl ${dark ? "bg-[#080812]/85 border-white/10" : "bg-white/85 border-slate-200"}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-black tracking-wider">
            UK<span className="text-purple-500">.</span>
          </a>

          <div className="hidden md:flex gap-7 text-sm font-medium">
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#skills" className="hover:text-purple-400">Skills</a>
            <a href="#projects" className="hover:text-purple-400">Projects</a>
            <a href="#education" className="hover:text-purple-400">Education</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className={`rounded-full border px-4 py-2 text-sm ${dark ? "border-white/20" : "border-slate-300"}`}
          >
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-purple-600/20 blur-[130px] rounded-full" />
        <div className="absolute top-40 right-0 w-96 h-96 bg-blue-600/20 blur-[130px] rounded-full" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 border border-purple-500/30 bg-purple-500/10 text-purple-400 rounded-full px-4 py-2 text-sm mb-7">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available for learning & opportunities
            </div>

            <p className="text-purple-400 font-semibold tracking-[0.25em] text-sm mb-4">
              HELLO, I'M
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Usman
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Khalid.
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold mt-6">
              Software Engineering Student
            </h2>

            <p className={`${muted} leading-8 mt-5 max-w-lg`}>
              Aspiring Software Developer passionate about building modern
              web applications, exploring AI and turning ideas into useful
              digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a href="#projects" className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 font-semibold hover:scale-105 transition">
                Explore My Work ↗
              </a>
              <a href="#contact" className={`rounded-xl border px-7 py-3.5 font-semibold hover:border-purple-400 transition ${dark ? "border-white/20" : "border-slate-300"}`}>
                Contact Me
              </a>
            </div>

            <div className="flex gap-6 mt-10 text-sm font-semibold">
              <a href="https://github.com/Usman14257" target="_blank" rel="noreferrer" className="hover:text-purple-400">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/usman-khalid-7b622337b" target="_blank" rel="noreferrer" className="hover:text-purple-400">LinkedIn ↗</a>
              <a href="https://www.instagram.com/usman_khalid14/" target="_blank" rel="noreferrer" className="hover:text-purple-400">Instagram ↗</a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 shadow-2xl">
                <img
                  src="/profile.png"
                  alt="Usman Khalid profile"
                  className="w-full h-full rounded-full object-cover border-4 border-[#11111c]"
                />
              </div>
              <div className={`absolute -bottom-3 -right-5 rounded-2xl border p-4 shadow-xl ${dark ? "bg-[#171729] border-white/10" : "bg-white border-slate-200"}`}>
                <p className="text-xs text-purple-400 font-bold">MY JOURNEY</p>
                <p className="font-bold">Learn. Build. Grow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-purple-400 text-sm font-bold tracking-widest">GET TO KNOW ME</p>
        <h2 className="text-4xl font-black mt-3 mb-8">About Me<span className="text-purple-500">.</span></h2>
        <div className={`rounded-3xl border p-8 md:p-10 ${card}`}>
          <p className={`${muted} leading-8 text-lg`}>
            I am a BS Software Engineering student at The Islamia University
            of Bahawalpur. I enjoy learning programming, developing web
            applications and exploring artificial intelligence. My goal is
            to keep improving my technical skills and create software that
            solves real-world problems.
          </p>
        </div>
      </section>

      
<section id="skills" className={`py-24 ${dark ? "bg-white/[0.02]" : "bg-slate-100"}`}>
  <div className="max-w-6xl mx-auto px-6">

    <p className="text-purple-400 text-sm font-bold tracking-widest">
      WHAT I WORK WITH
    </p>

    <h2 className="text-4xl font-black mt-3 mb-4">
      My Skills<span className="text-purple-500">.</span>
    </h2>

    <p className={`${muted} max-w-xl leading-7 mb-12`}>
      My current technical skills and technologies I am learning
      to build useful software applications.
    </p>

    <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">

      {[
        { name: "Python", level: 65, icon: "🐍", category: "Programming" },
        { name: "C++", level: 55, icon: "⚙️", category: "Programming" },
        { name: "JavaScript", level: 45, icon: "🟨", category: "Programming" },
        { name: "TypeScript", level: 35, icon: "🔷", category: "Programming" },
        { name: "React", level: 40, icon: "⚛️", category: "Frontend" },
        { name: "Next.js", level: 40, icon: "▲", category: "Frontend" },
        { name: "HTML", level: 70, icon: "🌐", category: "Web Development" },
        { name: "CSS", level: 60, icon: "🎨", category: "Web Development" },
        { name: "SQL", level: 45, icon: "🗄️", category: "Database" },
      ].map((skill) => (
        <div key={skill.name} className="group">

          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xl">
                {skill.icon}
              </div>

              <div>
                <h3 className="font-bold text-base">
                  {skill.name}
                </h3>
                <p className={`text-xs ${muted}`}>
                  {skill.category}
                </p>
              </div>
            </div>

            <span className="text-purple-400 font-bold text-sm">
              {skill.level}%
            </span>
          </div>

          <div className={`h-3 w-full rounded-full overflow-hidden ${dark ? "bg-white/10" : "bg-slate-300"}`}>
            <div
              style={{ width: `${skill.level}%` }}
              className="h-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 transition-all duration-1000 ease-out group-hover:brightness-125"
            />
          </div>

        </div>
      ))}

    </div>
  </div>
</section>

      <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="text-purple-400 text-sm font-bold tracking-widest">LET'S CONNECT</p>
        <h2 className="text-4xl md:text-5xl font-black mt-4">Have a project in mind?</h2>
        <p className={`${muted} mt-5 max-w-xl mx-auto leading-7`}>
          I would love to connect, learn and explore new opportunities.
          Feel free to reach out.
        </p>
        <a href="mailto:usmankhalid1423@gmail.com" className="inline-block mt-9 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-bold hover:scale-105 transition">
          Say Hello ✉
        </a>
        <div className="flex justify-center flex-wrap gap-7 mt-10 text-sm">
          <a href="https://github.com/Usman14257" target="_blank" rel="noreferrer" className="hover:text-purple-400">GitHub</a>
          <a href="https://www.linkedin.com/in/usman-khalid-7b622337b" target="_blank" rel="noreferrer" className="hover:text-purple-400">LinkedIn</a>
          <a href="https://www.instagram.com/usman_khalid14/" target="_blank" rel="noreferrer" className="hover:text-purple-400">Instagram</a>
        </div>
      </section>

      <footer className={`border-t py-7 text-center text-sm ${dark ? "border-white/10 text-slate-500" : "border-slate-200 text-slate-500"}`}>
        © 2026 Usman Khalid. Built with passion.
      </footer>
    </main>
  );
}
