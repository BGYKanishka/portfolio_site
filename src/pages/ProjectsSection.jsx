import React, { useState, useRef, useLayoutEffect } from 'react';
import { projectsData } from '../data/projectsData';
import { Github, ArrowUpRight, ChevronRight } from 'lucide-react';
import PageTitle from '../components/PageTitle';

const typeLabel = {
  systems: 'Systems',
  ai: 'AI / Native',
  distributed: 'Distributed Systems',
  fullstack: 'Full-Stack',
};

// Each project index turns a different side of the box into view
const PROJECT_TURNS = [
  {
    axis: 'y',
    depthClass: 'project-depth--90',
    turnClass: 'project-turn--left',
    outFace: 'project-box-face--front-y',
    inFace: 'project-box-face--left',
    midFace: null,
  },
  {
    axis: 'y',
    depthClass: 'project-depth--90',
    turnClass: 'project-turn--right',
    outFace: 'project-box-face--front-y',
    inFace: 'project-box-face--right',
    midFace: null,
  },
  {
    axis: 'x',
    depthClass: 'project-depth--90',
    turnClass: 'project-turn--top',
    outFace: 'project-box-face--front-x',
    inFace: 'project-box-face--top',
    midFace: null,
  },
  {
    axis: 'x',
    depthClass: 'project-depth--90',
    turnClass: 'project-turn--bottom',
    outFace: 'project-box-face--front-x',
    inFace: 'project-box-face--bottom',
    midFace: null,
  },
  {
    axis: 'y',
    depthClass: 'project-depth--180',
    turnClass: 'project-turn--back-y',
    outFace: 'project-box-face--front-y',
    inFace: 'project-box-face--back-y',
    midFace: 'project-box-face--right',
  },
  {
    axis: 'x',
    depthClass: 'project-depth--180',
    turnClass: 'project-turn--back-x',
    outFace: 'project-box-face--front-x',
    inFace: 'project-box-face--back-x',
    midFace: 'project-box-face--bottom',
  },
];

function ProjectDetails({ project, index, total, interactive = true }) {
  return (
    <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-2xl p-6 md:p-8 flex flex-col h-full">
      {/* Top Metadata Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          {typeLabel[project.type] ?? project.type}
        </span>

        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          {project.status === 'Ongoing' && (
            <span className="text-emerald-600 dark:text-emerald-400"> · In Progress</span>
          )}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-4">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Key Highlights */}
      {project.highlights?.length > 0 && (
        <div className="pt-5 mb-6 border-t border-zinc-100 dark:border-zinc-800/80">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
            Key Highlights
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {project.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs md:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300"
              >
                <span className="text-zinc-400 dark:text-zinc-600 select-none">—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technology Stack */}
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2.5">
          Stack
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-zinc-100/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-800 rounded-md font-mono text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-zinc-100 dark:border-zinc-800/80 mt-auto">
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={interactive ? undefined : -1}
            aria-label={`View ${project.title} source on GitHub`}
            className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors font-medium text-sm"
          >
            <Github size={16} />
            <span>Source Code</span>
          </a>
        )}

        {project.auxLink && (
          <a
            href={project.auxLink.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={interactive ? undefined : -1}
            className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium text-sm ml-auto group/action"
          >
            <span>{project.auxLink.label}</span>
            <ArrowUpRight
              size={15}
              className="group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5 transition-transform"
            />
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection({ isStacked = false }) {
  const total = projectsData.length;
  const [swapState, setSwapState] = useState({
    current: 0,
    prev: null,
    animKey: 0,
  });
  const [boxDims, setBoxDims] = useState({ halfW: 376, halfH: 215 });
  const sizerRef = useRef(null);

  // Measure the natural full-size card dimensions so 3D faces match 1:1 with zero zoom overflow
  useLayoutEffect(() => {
    const el = sizerRef.current;
    if (!el) return;

    const measure = () => {
      const nextHalfW = el.offsetWidth / 2;
      const nextHalfH = el.offsetHeight / 2;
      if (nextHalfW > 0 && nextHalfH > 0) {
        setBoxDims((prev) =>
          Math.abs(prev.halfW - nextHalfW) < 0.25 && Math.abs(prev.halfH - nextHalfH) < 0.25
            ? prev
            : { halfW: nextHalfW, halfH: nextHalfH }
        );
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { current, prev, animKey } = swapState;
  const isAnimating = prev !== null;
  const turn = PROJECT_TURNS[current % PROJECT_TURNS.length];

  function selectProject(nextIndex) {
    setSwapState((state) => {
      if (nextIndex === state.current) return state;
      return {
        current: nextIndex,
        prev: state.current,
        animKey: state.animKey + 1,
      };
    });
  }

  function handleAnimationEnd(e) {
    if (e.target !== e.currentTarget) return;
    setSwapState((state) => (state.prev === null ? state : { ...state, prev: null }));
  }

  function handleTabKeyDown(e, idx) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectProject((idx + 1) % total);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectProject((idx - 1 + total) % total);
    }
  }

  return (
    <>
      {!isStacked && <PageTitle title="Projects" />}

      <section
        className={`px-6 flex flex-col overflow-x-clip transition-colors duration-300 relative ${
          isStacked ? 'py-12 md:py-24' : 'pt-4 pb-12 md:pt-6 md:pb-16'
        }`}
      >
        {/* Ambient Background */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/4 -right-32 w-[30rem] h-[30rem] bg-blue-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full" />
          <div className="absolute bottom-1/4 -left-32 w-[24rem] h-[24rem] bg-emerald-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12 text-center md:text-left">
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
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors shrink-0 mx-auto md:mx-0 group/link"
            >
              <Github size={16} />
              <span>More on GitHub</span>
              <ArrowUpRight
                size={15}
                className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"
              />
            </a>
          </div>

          {/* Master-Detail Split Layout */}
          <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] lg:grid-cols-[320px_1fr] gap-6 lg:gap-8 items-start">

            {/* Left Column: Project Selector List */}
            <div className="flex flex-col space-y-2" role="tablist" aria-label="Projects list">
              {projectsData.map((project, idx) => {
                const isSelected = idx === current;
                return (
                  <div key={project.id} className="flex flex-col">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => selectProject(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`relative w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 group cursor-pointer ${
                        isSelected
                          ? 'bg-white dark:bg-[#18181b] border-zinc-300 dark:border-zinc-700 shadow-sm'
                          : 'bg-transparent border-transparent hover:bg-white/60 dark:hover:bg-zinc-900/50 hover:border-zinc-200/70 dark:hover:border-zinc-800/80'
                      }`}
                    >
                      {/* Animated left accent bar */}
                      <span
                        className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-blue-500 dark:bg-blue-400 transition-all duration-300 origin-center"
                        style={{
                          opacity: isSelected ? 1 : 0,
                          transform: isSelected ? 'scaleY(1)' : 'scaleY(0.3)',
                        }}
                      />

                      <div className="flex items-start gap-3 min-w-0 pl-1.5">
                        <span
                          className={`text-xs font-mono mt-0.5 shrink-0 transition-colors duration-200 ${
                            isSelected
                              ? 'text-blue-600 dark:text-blue-400 font-semibold'
                              : 'text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-500 dark:group-hover:text-zinc-400'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-semibold tracking-tight truncate transition-colors duration-200 ${
                              isSelected
                                ? 'text-zinc-900 dark:text-zinc-50'
                                : 'text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200'
                            }`}
                          >
                            {project.title}
                          </div>
                          <div className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
                            {typeLabel[project.type] ?? project.type}
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        size={16}
                        className={`shrink-0 transition-all duration-200 ${
                          isSelected
                            ? 'text-blue-600 dark:text-blue-400 translate-x-0.5 rotate-90 md:rotate-0'
                            : 'text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-500 dark:group-hover:text-zinc-400'
                        }`}
                      />
                    </button>

                    {/* Mobile Inline Details (shown under active item on < md) */}
                    {isSelected && (
                      <div className="mt-2 mb-3 md:hidden">
                        <ProjectDetails
                          project={project}
                          index={idx}
                          total={total}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Full-Size 3D Rotating Box (Desktop) */}
            <div className="hidden md:block relative min-w-0">
              {/* Hidden sizer keeps consistent full card height matching the tallest project */}
              <div
                ref={sizerRef}
                aria-hidden="true"
                className="grid invisible pointer-events-none select-none"
              >
                {projectsData.map((project, idx) => (
                  <div key={project.id} className="col-start-1 row-start-1">
                    <ProjectDetails
                      project={project}
                      index={idx}
                      total={total}
                      interactive={false}
                    />
                  </div>
                ))}
              </div>

              {isAnimating ? (
                <div
                  className="project-box-scene absolute inset-0"
                  style={{
                    '--turn-depth': `${turn.axis === 'y' ? boxDims.halfW : boxDims.halfH}px`,
                  }}
                >
                  <div key={`d-${animKey}`} className={`project-box-depth ${turn.depthClass}`}>
                    <div
                      key={`r-${animKey}`}
                      onAnimationEnd={handleAnimationEnd}
                      className={`project-box-stage ${turn.turnClass}`}
                    >
                      <div aria-hidden="true" className={`project-box-face ${turn.outFace} pointer-events-none`}>
                        <ProjectDetails
                          project={projectsData[prev]}
                          index={prev}
                          total={total}
                          interactive={false}
                        />
                      </div>

                      {turn.midFace && (
                        <div aria-hidden="true" className={`project-box-face ${turn.midFace} pointer-events-none`}>
                          <div className="w-full h-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-[#27272a] rounded-2xl" />
                        </div>
                      )}

                      <div className={`project-box-face ${turn.inFace}`}>
                        <ProjectDetails
                          project={projectsData[current]}
                          index={current}
                          total={total}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0">
                  <ProjectDetails
                    project={projectsData[current]}
                    index={current}
                    total={total}
                  />
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
