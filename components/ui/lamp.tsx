"use client";
import React from "react";
import {motion} from "framer-motion";
import {cn} from "@/lib/utils";

export function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{opacity: 0.5, y: 100}}
        whileInView={{opacity: 1, y: 0}}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center font-[family-name:var(--font-familjen)] text-4xl font-medium tracking-tight text-transparent md:text-7xl">
        Perguntas frequentes <br />
        <span className="font-[family-name:var(--font-chillax)] text-base font-normal tracking-normal md:text-xl">
          Dúvidas que todo dono de negócio tem antes de começar.
        </span>
      </motion.h1>
    </LampContainer>
  );
}

export const LampContainer = ({children, className}: {children: React.ReactNode; className?: string}) => {
  return (
    <div className={cn("relative isolate w-full overflow-hidden bg-black z-0", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-[480px] w-full items-center justify-center isolate overflow-hidden">
        <motion.div
          initial={{opacity: 0.5, width: "25rem"}}
          whileInView={{opacity: 1, width: "40rem"}}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops, var(--tw-gradient-from), var(--tw-gradient-via, transparent), var(--tw-gradient-to)))`,
            maskImage:
              "linear-gradient(to top, transparent, #000 160px), linear-gradient(to right, transparent, #000 160px)",
            WebkitMaskImage:
              "linear-gradient(to top, transparent, #000 160px), linear-gradient(to right, transparent, #000 160px)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]">
        </motion.div>
        <motion.div
          initial={{opacity: 0.5, width: "25rem"}}
          whileInView={{opacity: 1, width: "40rem"}}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops, var(--tw-gradient-from), var(--tw-gradient-via, transparent), var(--tw-gradient-to)))`,
            maskImage:
              "linear-gradient(to top, transparent, #000 160px), linear-gradient(to left, transparent, #000 160px)",
            WebkitMaskImage:
              "linear-gradient(to top, transparent, #000 160px), linear-gradient(to left, transparent, #000 160px)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]">
        </motion.div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-50 blur-3xl"></div>
        <motion.div
          initial={{width: "8rem"}}
          whileInView={{width: "16rem"}}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-cyan-400 blur-2xl"></motion.div>
        <motion.div
          initial={{width: "15rem"}}
          whileInView={{width: "30rem"}}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-cyan-400 "></motion.div>

      </div>

      <div className="relative z-50 flex w-full flex-col items-center">{children}</div>
    </div>
  );
};
