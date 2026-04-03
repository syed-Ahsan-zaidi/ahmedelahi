import { SOCIAL_LINKS } from "@/constants";

// 1. Mail Icon SVG
const MailIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

// 2. GitHub Icon SVG
const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

// 3. LinkedIn Icon SVG
const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
        <p className="text-gray-500 mb-10 text-lg leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <a href={`mailto:${SOCIAL_LINKS.email}`} className="p-8 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-blue-500 transition-all">
            <div className="flex justify-center mb-4 text-blue-600">
              <MailIcon size={32} />
            </div>
            <h3 className="font-bold">Email</h3>
            <p className="text-sm text-gray-500 mt-2 truncate">{SOCIAL_LINKS.email}</p>
          </a>

          {/* GitHub */}
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="p-8 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-slate-900 dark:hover:border-white transition-all">
            <div className="flex justify-center mb-4 text-slate-800 dark:text-slate-200">
              <GithubIcon size={32} />
            </div>
            <h3 className="font-bold">GitHub</h3>
            <p className="text-sm text-gray-500 mt-2">View Projects</p>
          </a>

          {/* LinkedIn */}
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-8 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-blue-700 transition-all">
            <div className="flex justify-center mb-4 text-[#0077b5]">
              <LinkedinIcon size={32} />
            </div>
            <h3 className="font-bold">LinkedIn</h3>
            <p className="text-sm text-gray-500 mt-2">Connect</p>
          </a>
        </div>
      </div>
    </section>
  );
}

