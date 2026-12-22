import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  desc: string;
  tags: string[];
  featuredTag?: string;
  image: string;
  imageAlt?: string;
  secondaryScreenshot?: { src: string; alt: string };
  link?: string;
  linkLabel?: string;
};

export default function ProjectLandscapeCard({ project, playClick }: { project: Project; playClick: () => void }) {
  return (
    <article
      className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-zinc-950 transition-colors hover:border-indigo-400/60 focus-within:border-indigo-400/60 ${project.featuredTag ? "border-indigo-400/45" : "border-white/10"}`}
    >
      <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-zinc-900">
        {project.secondaryScreenshot ? (
          <div className="absolute inset-0 bg-linear-to-br from-emerald-800 via-emerald-950 to-zinc-950">
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              width={460}
              height={997}
              sizes="(min-width: 1380px) 170px, (min-width: 1024px) 13vw, (min-width: 640px) 19vw, 38vw"
              className="absolute top-[8%] left-[10%] z-10 h-auto w-[42%] rounded-2xl border border-white/25 bg-zinc-950 p-0.5 shadow-xl shadow-black/50"
            />
            <Image
              src={project.secondaryScreenshot.src}
              alt={project.secondaryScreenshot.alt}
              width={460}
              height={997}
              sizes="(min-width: 1380px) 150px, (min-width: 1024px) 11vw, (min-width: 640px) 17vw, 34vw"
              className="absolute top-[19%] right-[10%] h-auto w-[36%] rounded-2xl border border-white/25 bg-zinc-950 p-0.5 shadow-xl shadow-black/50"
            />
          </div>
        ) : (
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            fill
            sizes="(min-width: 1380px) 415px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, calc(100vw - 48px)"
            className="object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col items-start p-5">
        <h4 className="text-xl font-bold tracking-tight">{project.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-white/75">{project.desc}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className={`rounded-full px-2.5 py-1 text-xs ${tag === project.featuredTag ? "bg-indigo-500/20 font-semibold text-indigo-200" : "bg-white/5 text-white/70"}`}>
              {tag}
            </li>
          ))}
        </ul>
        {project.link && project.linkLabel && (
          <div className="mt-auto pt-5">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.linkLabel}: ${project.title} (opens in a new tab)`}
              onClick={playClick}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-indigo-300/30 bg-indigo-500/10 px-3.5 py-2 text-sm font-semibold text-indigo-100 transition-colors hover:bg-indigo-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
            >
              {project.linkLabel}
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}