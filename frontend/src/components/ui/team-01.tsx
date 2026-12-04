"use client";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "motion/react";

type TeamMember = {
  name: string;
  contribution: string;
  image: string;
};

const teamData: TeamMember[] = [
  {
    name: "Abhinav Singh",
    contribution: "well, lalalala (^^)",
    image:
      "/images/team/abhinav-portrait.webp",
  },
  {
    name: "Khushi Garg",
    contribution: "Research and Backend Development",
    image:
      "/images/team/khushi-image-2-arch.webp",
  },
  {
    name: "Rajan Chauhan",
    contribution: "Research and RAG Implementation",
    image:
      "/images/team/rajan-portrait-oval.webp",
  },
];

const Team = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="team-title" className="flex min-h-dvh items-center bg-white">
      <div className="w-full py-12 sm:py-14">
        <div className="flex w-full flex-col items-center justify-center gap-10 px-5 md:gap-12 lg:px-[4vw]">
          <motion.div
            initial={reducedMotion ? false : { y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="max-w-xl mx-auto flex flex-col items-center justify-center text-center gap-4"
          >
            <Badge variant={"outline"} className="px-3 py-1 h-auto text-sm">
              Team
            </Badge>
            <h2 id="team-title" className="text-3xl md:text-5xl font-medium text-foreground">
              Contributors
            </h2>
          </motion.div>
          <div className="grid w-full grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-3">
            {teamData.map((value, index) => {
              return (
                <motion.div
                  key={value.name}
                  initial={reducedMotion ? false : { y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="group flex w-full max-w-[260px] flex-col items-center gap-6 text-center"
                >
                  <Image
                    className="h-auto w-full group-hover:grayscale motion-safe:transition-[filter] duration-300"
                    width={270}
                    height={336}
                    sizes="(min-width: 820px) 260px, (min-width: 640px) 30vw, 260px"
                    src={value.image}
                    alt={value.name}
                  />
                  <div className="w-full flex flex-col gap-4 items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <h3 className="text-2xl font-medium text-foreground">
                        {value.name}
                      </h3>
                      <p className="text-sm font-normal text-muted-foreground">
                        {value.contribution}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
