
import React from 'react';
import PageTitle from '../components/PageTitle';

export default function AboutSection() {
  return (
    <>
      <PageTitle title="About" />

      <section className="px-6 flex items-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-0 md:pb-0 transition-colors duration-300">

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text Column */}
          <div className="flex flex-col items-start text-left z-20 order-2 md:order-2 self-start md:pt-12">

            {/* Introduction */}
            <div className="mb-8">

              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 dark:text-emerald-400 mb-5 block">
                Software Engineering Undergraduate
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 leading-[1.1]">
                Building Software.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                  Understanding Systems.
                </span>
              </h2>

            </div>

            {/* Background */}
            <div className="space-y-5 text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl">

              <p>
                I'm a Software Engineering undergraduate at the{' '}
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                  University of Kelaniya
                </strong>
                , interested in building practical software and understanding
                how technology works behind the scenes.
              </p>

              <p>
                My experience spans different areas of software development,
                including backend systems, web applications, and AI-powered
                projects. I also enjoy exploring{' '}
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                  Linux, cloud computing, containerization, and DevOps
                </strong>
                , particularly how applications are deployed, connected,
                and operated.
              </p>

              <p>
                I enjoy taking ownership of projects from idea to
                implementation - writing code, solving problems, testing,
                and getting things running. I'm continuously learning,
                experimenting, and building to become a better engineer.
              </p>

            </div>
          </div>

          {/* Portrait Column */}
          <div className="relative w-full flex justify-center md:justify-start order-1 md:order-1 mb-6 md:mb-0">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 blur-[100px] w-[16rem] h-[16rem] md:w-[24rem] md:h-[24rem] lg:w-[28rem] lg:h-[28rem] opacity-20 dark:opacity-30 rounded-full z-0 pointer-events-none"></div>

            <div className="relative z-10 group flex justify-center">
              <img
                src="./portrait.webp"
                loading="lazy"
                alt="Yehan Kanishka"
                className="w-[22rem] sm:w-[26rem] md:w-[32rem] lg:w-[38rem] h-auto object-contain drop-shadow-2xl grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
              />
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
