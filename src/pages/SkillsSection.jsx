import React, { useState } from 'react';
import { skillsData } from '../data/skillsData';
import PageTitle from '../components/PageTitle';
import { Network, ShieldCheck, Database, Code2 } from 'lucide-react';

const fallbackIcons = {
  network: Network,
  shield: ShieldCheck,
  database: Database,
};

function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (skill.icon && !failed) {
    return (
      <img
        src={skill.icon}
        alt={skill.title}
        onError={() => setFailed(true)}
        className={`w-4 h-4 object-contain shrink-0 group-hover:scale-110 transition-transform duration-200 ${skill.invertDark ? 'dark:invert' : ''}`}
        loading="lazy"
      />
    );
  }

  const Fallback = fallbackIcons[skill.fallbackIcon] || Code2;
  return <Fallback size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />;
}

export default function SkillsSection({ isStacked = false }) {
  return (
    <>
      {!isStacked && <PageTitle title="Skills" />}
      <section className={`px-6 flex flex-col overflow-x-clip transition-colors duration-300 relative ${isStacked ? 'py-12 md:py-24' : 'pt-4 pb-12 md:pt-6 md:pb-16'}`}>

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500 blur-[120px] opacity-10 dark:opacity-20 rounded-full"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500 blur-[120px] opacity-10 dark:opacity-20 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="text-center md:text-left mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 leading-[1.1]">
              Technical{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Stack.
              </span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
              Languages, frameworks, and infrastructure tools I use to build and ship software end to end.
            </p>
          </div>

          {/* Categories */}
          <div className="space-y-10">
            {skillsData.map((category, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-6 items-center">

                {/* Category label */}
                <div className="flex md:flex-col md:items-start items-center gap-2.5">
                  <div className="w-6 h-[2px] bg-blue-500 rounded-full shrink-0 hidden md:block"></div>
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-500">
                    {category.category}
                  </h3>
                  <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800 md:hidden"></div>
                </div>

                {/* Skills row */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-xl hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/5 transition-all duration-200 group"
                    >
                      <SkillIcon skill={skill} />
                      <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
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
