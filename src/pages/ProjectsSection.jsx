import React from 'react';
import { projectsData } from '../data/projectsData';
import { Github, ExternalLink } from 'lucide-react';
import PageTitle from '../components/PageTitle';

// Minimal SVG architecture diagram renderer
function ArchDiagram({ architecture }) {
  if (!architecture) return null;

  const typeColors = {
    client: { bg: '#3b82f6', border: '#60a5fa' },
    core: { bg: '#8b5cf6', border: '#a78bfa' },
    service: { bg: '#10b981', border: '#34d399' },
    transport: { bg: '#f59e0b', border: '#fbbf24' },
    storage: { bg: '#6b7280', border: '#9ca3af' },
    runtime: { bg: '#06b6d4', border: '#22d3ee' },
    gateway: { bg: '#ec4899', border: '#f472b6' },
    input: { bg: '#3b82f6', border: '#60a5fa' },
    output: { bg: '#10b981', border: '#34d399' },
  };

  const { nodes = [], edges = [] } = architecture;

  // Lay nodes out in a simple grid
  const cols = Math.min(nodes.length, 3);
  const rows = Math.ceil(nodes.length / cols);
  const W = 140, H = 44, GAP_X = 56, GAP_Y = 54;
  const svgW = cols * W + (cols - 1) * GAP_X + 40;
  const svgH = rows * H + (rows - 1) * GAP_Y + 40;

  const positions = nodes.reduce((acc, node, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    acc[node.id] = {
      x: 20 + col * (W + GAP_X),
      y: 20 + row * (H + GAP_Y),
    };
    return acc;
  }, {});

  return (
    <div className="w-full overflow-x-auto rounded-xl bg-zinc-900/60 dark:bg-zinc-950/80 border border-zinc-700/40 dark:border-zinc-800/60 p-4 mb-6">
      <svg
        width={svgW}
        height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="min-w-full"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#6b7280" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map((edge, i) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          if (!from || !to) return null;
          const x1 = from.x + W / 2;
          const y1 = from.y + H / 2;
          const x2 = to.x + W / 2;
          const y2 = to.y + H / 2;

          // Shorten line to stop at node boundary
          const dx = x2 - x1, dy = y2 - y1;
          const len = Math.sqrt(dx * dx + dy * dy);
          const ux = dx / len, uy = dy / len;
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const sx = x1 + ux * (W / 2 + 2);
          const sy = y1 + uy * (H / 2 + 2);
          const ex = x2 - ux * (W / 2 + 8);
          const ey = y2 - uy * (H / 2 + 8);

          return (
            <g key={i}>
              <line
                x1={sx} y1={sy} x2={ex} y2={ey}
                stroke="#4b5563" strokeWidth="1.5"
                markerEnd="url(#arrow)"
                strokeDasharray="4 3"
              />
              {edge.label && (
                <text x={mx} y={my - 5} textAnchor="middle" fill="#9ca3af" fontSize="9" fontWeight="500">
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const color = typeColors[node.type] || typeColors.core;
          return (
            <g key={node.id}>
              <rect
                x={pos.x} y={pos.y} width={W} height={H} rx="8"
                fill={color.bg + '22'}
                stroke={color.border}
                strokeWidth="1.2"
              />
              <text
                x={pos.x + W / 2}
                y={pos.y + H / 2 + 4}
                textAnchor="middle"
                fill={color.border}
                fontSize="11"
                fontWeight="600"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const typeLabel = {
  systems: 'Systems',
  ai: 'AI / Native',
  distributed: 'Distributed',
  fullstack: 'Full-Stack',
};

const typeBadge = {
  systems: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  ai: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  distributed: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  fullstack: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

export default function ProjectsSection() {

  return (
    <>
      <PageTitle title="Projects" />
      <section className="px-6 flex flex-col justify-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-20 md:pb-20 transition-colors duration-300 relative">

        {/* Ambient */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-blue-500 blur-[150px] opacity-10 dark:opacity-20 rounded-full"></div>
          <div className="absolute bottom-1/4 -left-32 w-[24rem] h-[24rem] bg-purple-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="text-center md:text-left mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-[1.1]">
              Featured <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Projects.
              </span>
            </h2>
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
                  {
                    project.highlights && (
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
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
