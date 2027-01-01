import { ArrowRight, Calendar, Coffee, Megaphone, Store, Wheat } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { KaryaSlider } from "./karya-slider";
import { FadeIn } from "@/components/ui/motion-primitives";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageClass: string;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
    {
    id: "kalender",
    icon: Calendar,
    iconLabel: "Kalender 2027",
    title: "Desain kalender 2027",
    description: "Kalender siap cetak dengan tata letak tanggal yang rapi dan mudah dibaca.",
    meta: "Desain cetak",
    imageClass: "aspect-[297/420]",
    image: "/karya-kalender.webp",
    imageAlt: "Desain kalender 2027",
  },
  { id: "karce", icon: Coffee, iconLabel: "Karce Coffee", title: "Identitas merek untuk kedai kopi", description: "Logo, variasi warna, tipografi, serta penerapan pada gelas dan papan nama.", meta: "Branding", imageClass: "aspect-[1272/1600]", image: "/karya-karce.webp", imageAlt: "Identitas merek untuk kedai kopi" },
  { id: "persekat", icon: Megaphone, iconLabel: "Persekat", title: "Konten media sosial Persekat Tegal", description: "Desain matchday, gol, klasemen, starting XI, dan jadwal pertandingan.", meta: "Social Media Specialist", imageClass: "aspect-[1600/988]", image: "/karya-persekat.webp", imageAlt: "Konten media sosial Persekat Tegal" },
  { id: "hasta", icon: Store, iconLabel: "8 Hasta Street Food Station", title: "Gate event sesuai permintaan pelanggan", description: "Gerbang masuk bernuansa tropis untuk pasar kreasi Geger Geden, lengkap dengan logo tenant.", meta: "Desain gate event", imageClass: "aspect-[1600/785]", image: "/karya-hasta.webp", imageAlt: "Gate event sesuai permintaan pelanggan" },
  { id: "bogasari", icon: Wheat, iconLabel: "Bogasari", title: "Gate event produk bertema Imlek", description: "Gerbang event yang menonjolkan produk tepung terigu Bogasari.", meta: "Desain gate event", imageClass: "aspect-[1600/671]", image: "/karya-bogasari.webp", imageAlt: "Gate event produk bertema Imlek" },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              Karya saya
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Beberapa desain yang pernah saya kerjakan.
            </p>
          </FadeIn>
        ) : null}

        {viewMoreVisible ? (
          <KaryaSlider works={PROJECTS.map(({ id, iconLabel, image, imageAlt }) => ({ id, iconLabel, image, imageAlt }))} />
        ) : (
          <div className="columns-1 gap-6 md:columns-2 md:gap-7">
            {items.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-visible:outline-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
            >
              Lihat semua karya
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="group/project border-foreground/8 bg-background flex translate-y-0 cursor-pointer flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:shadow-[0_10px_20px_-8px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.08)] sm:p-3.5 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6),0_4px_8px_-4px_rgb(0_0_0/0.4)]">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
            <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-foreground text-sm font-medium tracking-tight">
            {project.iconLabel}
          </span>
        </header>

        <div
          className={`ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1 ${project.imageClass}`}
        >
          <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/project:scale-[1.06]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
            <a className="absolute inset-0" href={project.image} target="_blank" rel="noopener noreferrer" aria-label={`Lihat ${project.iconLabel} ukuran penuh`} />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
          {project.meta}
        </p>
      </article>
    </FadeIn>
  );
}
