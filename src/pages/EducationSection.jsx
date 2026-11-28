import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageTitle from '../components/PageTitle';

const degreeSpecializations = [
  "Net-Centric Applications",
  "Data Science and Engineering Applications",
  "Business Engineering Applications",
  "Health Informatic Applications",
];

const alResults = [
  { subject: "Combined Mathematics", grade: "A" },
  { subject: "Physics", grade: "B" },
  { subject: "Chemistry", grade: "B" },
];

const certificates = [
  {
    id: 1,
    title: "AWS Technical Essentials",
    issuer: "Amazon Web Services",
    description:
      "Core AWS architecture across compute, containers, and serverless (EC2, ECS, EKS, Lambda), block, object, and file storage (EBS, S3, EFS, FSx), relational and NoSQL databases, VPC networking, Security Groups, IAM, and monitoring.",
    tags: [
      "EC2",
      "ECS",
      "EKS",
      "Lambda",
      "S3",
      "EBS",
      "EFS",
      "FSx",
      "RDS",
      "DynamoDB",
      "VPC",
      "Security Groups",
      "IAM",
      "CloudWatch",
    ],
    pdfPath: "./certificates/aws-technical-essentials.pdf",
    year: "2026",
  },
  {
    id: 2,
    title: "AWS Well-Architected Foundations",
    issuer: "Amazon Web Services",
    description:
      "Architecture best practices across the six Well-Architected pillars: operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability.",
    tags: ["Well-Architected", "Reliability", "Security", "Cost Optimization", "Performance"],
    pdfPath: "./certificates/aws-well-architected-foundations.pdf",
    year: "2026",
  },
];

export default function EducationSection({ isStacked = false }) {
  return (
    <>
      {!isStacked && <PageTitle title="Education" />}
      <section
        className={`px-6 flex flex-col overflow-x-clip transition-colors duration-300 relative ${
          isStacked ? 'py-12 md:py-24' : 'pt-4 pb-12 md:pt-6 md:pb-16'
        }`}
      >
        {/* Ambient glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-1/4 -right-32 w-[28rem] h-[28rem] bg-blue-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
          <div className="absolute bottom-1/4 -left-32 w-[24rem] h-[24rem] bg-emerald-500 blur-[150px] opacity-8 dark:opacity-15 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">

          {/* Header */}
          <div className="text-center md:text-left mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 leading-[1.1]">
              Education &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Credentials.
              </span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed mx-auto md:mx-0">
              Academic background, foundational qualifications, and verified cloud certifications.
            </p>
          </div>

          {/* 1. Academic Background */}
          <div className="mb-12">
            <div className="flex items-center mb-5">
              <div className="w-6 h-[2px] bg-blue-500 mr-3 rounded-full"></div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                Academic Background
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Degree */}
              <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-2xl p-6 md:p-7 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      University of Kelaniya
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      Apr 2024 – Present
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-5">
                    B.Sc. (Hons.) Software Engineering
                  </h4>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                    Specializing Domains
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {degreeSpecializations.map((domain) => (
                      <li
                        key={domain}
                        className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                      >
                        <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
                        <span>{domain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* A/L Results */}
              <div className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-2xl p-6 md:p-7 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      R/Eheliyagoda Central College
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      2020 – 2023
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                      G.C.E. Advanced Level
                    </h4>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      Z-Score: <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">1.5318</strong>
                    </span>
                  </div>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800/80 divide-y divide-zinc-100 dark:divide-zinc-800/80">
                  {alResults.map((item) => (
                    <div
                      key={item.subject}
                      className="flex items-center justify-between py-2.5 first:pt-3.5 last:pb-0"
                    >
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">
                        {item.subject}
                      </span>
                      <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.grade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* 2. Certifications */}
          <div>
            <div className="flex items-center mb-5">
              <div className="w-6 h-[2px] bg-emerald-500 mr-3 rounded-full"></div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                Certifications
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-2xl p-6 md:p-7 flex flex-col hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h4>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-grow">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/50 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                    <a
                      href={cert.pdfPath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
