import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900">
      {/* 1. Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="text-blue-600 dark:text-blue-500">: Ahmed Elahi</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10">
            Full-Stack Developer & AI Enthusiast. Building high-performance web applications with 
            <span className="font-semibold text-slate-900 dark:text-white"> Next.js, Prisma, and PostgreSQL.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-500/25">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-4 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full font-bold transition-all">
              Let's Talk
            </a>
          </div>
        </div>
        
        {/* Background Decorative Circle */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl -z-10 opacity-50" />
      </section>

      {/* 3. Skills Section */}
      <Skills />

      {/* 4. Projects Section */}
      <Projects />

      {/* 5. Contact Section */}
      <Contact />

      {/* 6. Footer */}
      <footer className="py-10 text-center border-t border-slate-100 dark:border-slate-900 text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} : Ahmed Elahi. All rights reserved. phone:+923464669395</p>
        <p className="mt-2 font-medium">Built with Next.js 16 & Tailwind CSS</p>
      </footer>
    </main>
  );
}

