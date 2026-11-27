import React from 'react';
import { projectsData } from '../data/projectsData';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import PageTitle from '../components/PageTitle';

const typeLabel = {
  systems: 'Systems',
  ai: 'AI / Native',
  distributed: 'Distributed',
  fullstack: 'Full-Stack',
};

const typeBadge = {
  systems: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  ai: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  distributed: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
  fullstack: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
};

export default function ProjectsSection() {
  return (
    <>
      <PageTitle title="Projects" />
      <section className="px-6 flex flex-col justify-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-24 md:pb-20 transition-colors duration-300 relative">

        {/* Ambient */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-blue-500 blur-[150px] opacity-10 dark:opacity-20 rounded-full"></div>
          <div className="absolute bottom-1/4 -left-32 w-[24rem] h-[24rem] bg-purple-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 text-center md:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 leading-[1.1]">
                Featured{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                  Projects.
                </span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed mx-auto md:mx-0">
                Production deployments, systems tools, and distributed backends I've built and shipped.
              </p>
            </div>

            <a
              href="https://github.com/BGYKanishka"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shrink-0 mx-auto md:mx-0"
            >
              <span>More on GitHub</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 transition-all duration-500 group flex flex-col"
              >
                <div className="p-6 md:p-8 flex flex-col flex-grow">

                  {/* Top row: title + badges */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.type && (
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${typeBadge[project.type] ?? 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'}`}>
                        {typeLabel[project.type] ?? project.type}
                      </span>
                    )}
                    {project.status && (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors duration-300 ${project.status === 'Completed'
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-500/20'
                        : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-500/20'
                        }`}>
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key highlights */}
                  {project.highlights && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/50 rounded-full text-xs font-semibold tracking-wide"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center space-x-4 pt-5 border-t border-zinc-100 dark:border-zinc-800/80 mt-auto">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors font-medium text-sm"
                      >
                        <Github size={16} />
                        <span>View Source</span>
                      </a>
                    )}

                    {project.auxLink && (
                      <a
                        href={project.auxLink.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium text-sm ml-auto"
                      >
                        <ExternalLink size={16} />
                        <span>{project.auxLink.label}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
