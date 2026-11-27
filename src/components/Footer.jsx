import { Github, Linkedin, BookOpen, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-100 dark:bg-zinc-950 py-8 border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left: name + role */}
        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Yehan Kanishka</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Software Engineering Undergraduate</p>
        </div>

        {/* Center: socials */}
        <div className="flex items-center space-x-6">
          <a
            href="https://github.com/BGYKanishka"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition duration-300"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/yehan-kanishka/"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://medium.com/@bgykanishka"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition duration-300"
            aria-label="Medium"
          >
            <BookOpen size={20} />
          </a>
          <a
            href="mailto:bgykanishka@gmail.com"
            className="text-zinc-500 dark:text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition duration-300"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Right: copyright */}
        <p className="text-xs text-zinc-500 dark:text-zinc-400 tracking-wide">
          &copy; {currentYear} All rights reserved.
        </p>

      </div>
    </footer>
  );
}
