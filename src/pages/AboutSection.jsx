import React from 'react';
import PageTitle from '../components/PageTitle';

export default function AboutSection() {
  return (
    <>
      <PageTitle title="About" />
      <section className="px-6 flex items-center min-h-[calc(100vh-6rem)] pt-28 pb-16 md:pt-0 md:pb-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">

        {/* Left Column */}
        <div className="flex flex-col items-start text-left z-20 order-2 md:order-2 self-start md:pt-12">
          
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-[1.1]">
              My <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Background.
              </span>
            </h2>
          </div>

          <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl">
            <p>
              I am a Software Engineering undergraduate at the <strong className="font-semibold text-zinc-900 dark:text-zinc-100">University of Kelaniya</strong>, with a growing specialisation in <strong className="font-semibold text-zinc-900 dark:text-zinc-100">DevOps, cloud infrastructure, and systems engineering</strong>.
            </p>
            <p>
              My interests have naturally shifted toward how systems are deployed, scaled, and kept reliable at the infrastructure level — from container orchestration and cloud architecture (AWS) to building low-level tools and distributed backends from scratch.
            </p>
            <p>
              I focus on writing purposeful, maintainable code and building things that have a real, measurable impact — whether that's a custom kernel, a distributed payment system, or a privacy-first native macOS app.
            </p>
          </div>

        </div>

      {/* Right Column */}
        <div className="relative w-full flex justify-center md:justify-start order-1 md:order-1 mb-6 md:mb-0">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 blur-[100px] w-[16rem] h-[16rem] md:w-[24rem] md:h-[24rem] lg:w-[30rem] lg:h-[30rem] opacity-20 dark:opacity-30 rounded-full animate-pulse z-0 pointer-events-none"></div>

          <div className="relative z-10 group flex justify-center">
            
            <img
              src="./123.webp" 
              loading="lazy"
              alt="Yehan Kanishka"
              className="w-[24rem] sm:w-[28rem] md:w-[36rem] lg:w-[42rem] xl:w-[48rem] h-auto object-contain drop-shadow-2xl grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
            />
            
          </div>

        </div>

      </div>
    </section>
    </>
  );
}