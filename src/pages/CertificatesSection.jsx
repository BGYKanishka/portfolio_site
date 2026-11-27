import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import PageTitle from '../components/PageTitle';

const certificates = [
  {
    id: 1,
    title: "AWS Technical Essentials",
    issuer: "Amazon Web Services",
    description: "Core AWS services, infrastructure, security, and architectural concepts. Covers compute, storage, databases, networking, and the AWS shared responsibility model.",
    tags: ["EC2", "S3", "IAM", "VPC", "RDS", "CloudWatch"],
    color: "from-orange-500 to-amber-500",
    bgGlow: "bg-orange-500",
    pdfPath: "./certificates/aws-technical-essentials.pdf",
    year: "2025",
  },
  {
    id: 2,
    title: "AWS Well-Architected Foundations",
    issuer: "Amazon Web Services",
    description: "Deep dive into the AWS Well-Architected Framework's six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability.",
    tags: ["Well-Architected", "Reliability", "Security", "Cost Optimization", "Performance"],
    color: "from-blue-500 to-cyan-500",
    bgGlow: "bg-blue-500",
    pdfPath: "./certificates/aws-well-architected-foundations.pdf",
    year: "2025",
  },
];

export default function CertificatesSection() {
  return (
    <>
      <PageTitle title="Certificates" />
      <section className="px-6 flex flex-col justify-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-20 md:pb-20 transition-colors duration-300 relative">

        {/* Ambient glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/4 -right-32 w-[28rem] h-[28rem] bg-orange-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
          <div className="absolute bottom-1/3 -left-32 w-[24rem] h-[24rem] bg-blue-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="text-center md:text-left mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-[1.1]">
              Certificates &<br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 dark:from-orange-400 dark:to-blue-400">
                {" "}Credentials.
              </span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed mx-auto md:mx-0">
              Verified cloud and architecture certifications from Amazon Web Services.
            </p>
          </div>

          {/* Cert Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-all duration-500 group flex flex-col"
              >
                {/* Top gradient bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${cert.color}`}></div>

                <div className="p-7 flex flex-col flex-grow">

                  {/* Icon + year */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} bg-opacity-10`}>
                      <Award size={22} className="text-white" />
                    </div>
                    <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 tracking-widest uppercase">
                      {cert.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest mb-4">
                    {cert.issuer}
                  </p>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-grow">
                    {cert.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/50 rounded-full text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View button */}
                  <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800/80">
                    <a
                      href={cert.pdfPath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink size={15} />
                      View Certificate
                    </a>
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
