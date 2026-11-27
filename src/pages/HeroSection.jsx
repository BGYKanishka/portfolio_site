import React from 'react';
import { ArrowRight, Download, Code2, ServerCog } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

const focusAreas = [
  {
    title: 'Software Engineering',
    desc: 'Full-stack & AI-powered applications.',
    icon: Code2,
    iconStyle: 'text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Cloud & DevOps',
    desc: 'Docker, AWS & CI/CD automation.',
    icon: ServerCog,
    iconStyle: 'text-emerald-600 dark:text-emerald-400',
  },
];

export default function HeroSection() {
  return (
    <>
      <PageTitle title="Home" />
      <section className="px-6 flex items-end min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-0 md:pb-0">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 h-full">

          {/* Portrait Column */}
          <div className="flex flex-col items-center md:items-end justify-end self-end order-1 md:order-2 relative w-full h-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 blur-[100px] w-[16rem] h-[16rem] md:w-[24rem] md:h-[24rem] lg:w-[28rem] lg:h-[28rem] opacity-25 dark:opacity-35 rounded-full z-0 pointer-events-none"></div>
            <img
              src="./about.webp"
              fetchpriority="high"
              alt="Yehan Kanishka"
              className="w-[16rem] md:w-[24rem] lg:w-[28rem] h-auto object-contain object-bottom origin-bottom relative z-10 transition-transform duration-700 ease-in-out hover:scale-105"
            />
          </div>

          {/* Copy Column */}
          <div className="flex flex-col items-start text-left order-2 md:order-1 self-start md:pt-12 pb-6 z-20">

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-5 leading-[1.1]">
              Hello, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Yehan Kanishka.
              </span>
            </h1>

            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-lg mb-8 leading-relaxed">
              A <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Software Engineering undergraduate</strong> at the <strong className="font-semibold text-zinc-900 dark:text-zinc-100">University of Kelaniya</strong>. I build end-to-end software solutions and take ownership from development to deployment, with hands-on familiarity in cloud infrastructure, DevOps, and reliable system architectures.
            </p>

            {/* Core Focus */}
            <div className="w-full mb-9">
              <div className="flex items-center mb-4">
                <div className="w-6 h-[2px] bg-blue-500 mr-3 rounded-full"></div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                  What I Do
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {focusAreas.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div
                      key={area.title}
                      className="p-4 rounded-xl bg-white/70 dark:bg-[#18181b]/80 border border-zinc-200 dark:border-[#27272a] flex items-start gap-3"
                    >
                      <Icon size={18} className={`${area.iconStyle} shrink-0 mt-0.5`} />
                      <div>
                        <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm leading-tight">
                          {area.title}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                          {area.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <Link to="/projects" className="flex items-center justify-center space-x-2 bg-zinc-900 hover:bg-black dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 px-7 py-3.5 rounded-full text-sm font-semibold transition-all group">
                <span>View My Work</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <a href="./Yehan_Kanishka_CV.pdf" download className="flex items-center justify-center space-x-2 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 px-7 py-3.5 rounded-full text-sm font-semibold transition-all group">
                <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
                <span>Download CV</span>
              </a>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
