import React from 'react';
import { skillsData } from '../data/skillsData';
import PageTitle from '../components/PageTitle';

export default function SkillsSection() {
  return (
    <>
      <PageTitle title="Skills" />
      <section className="px-6 flex flex-col justify-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-20 md:pb-20 transition-colors duration-300 relative">

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500 blur-[120px] opacity-10 dark:opacity-20 rounded-full"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500 blur-[120px] opacity-10 dark:opacity-20 rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="text-center md:text-left mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-[1.1]">
              Technical <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Stack.
              </span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
              Languages, tools, and platforms I work with across cloud, systems, and full-stack development.
            </p>
          </div>

          {/* Categories */}
          <div className="space-y-12">
            {skillsData.map((category, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 items-start">

                {/* Category label */}
                <div className="flex md:flex-col md:items-start items-center gap-3 pt-1">
                  <div className="w-6 h-[2px] bg-blue-500 rounded-full shrink-0 hidden md:block"></div>
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-500">
                    {category.category}
                  </h3>
                  <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800 md:hidden"></div>
                </div>

                {/* Skills row */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-2.5 px-4 py-2.5 bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-xl hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/5 transition-all duration-200 group"
                    >
                      <img
                        src={skill.icon}
                        alt={skill.title}
                        className="w-5 h-5 object-contain shrink-0 group-hover:scale-110 transition-transform duration-200"
                        loading="lazy"
                      />
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                        {skill.title}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
