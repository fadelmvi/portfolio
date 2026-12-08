"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Brain,
  Github,
  Globe,
  Puzzle,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { getProjects, getAssetPath } from "@/lib/content";

const PAGE_SIZE = 3;

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Chrome Extension": Puzzle,
  Web: Globe,
  Mobile: Smartphone,
  "AI/ML": Brain,
};

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z]+/g, "-");
}

export function Projects() {
  const projects = getProjects();
  const counts = new Map<string, number>();
  projects.forEach((p) =>
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1),
  );
  const categories = [
    "All",
    ...[...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)!),
  ];
  const [category, setCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filtered =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);
  const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);

  function selectCategory(c: string) {
    setCategory(c);
    setShowAll(false);
  }

  return (
    <section id="projects" className="shell content-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span>03 /</span> SELECTED WORK
          </p>
          <h2>
            Selected work<span>.</span>
          </h2>
        </div>
        <p>
          A selection of applications, experiments,
          <br className="desktop-break" /> and ideas turned into something real.
        </p>
      </div>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => selectCategory(c)}
          >
            {c}
            <span>{c === "All" ? projects.length : counts.get(c)}</span>
          </button>
        ))}
      </div>
      <div className="project-grid" id="project-grid">
        {visible.map((p) => {
          const Icon = CATEGORY_ICONS[p.category] ?? Globe;
          return (
            <article
              className={`project-card category-${slug(p.category)}`}
              key={p.id}
            >
              <div className="project-image">
                {p.thumbnail.endsWith(".svg") ? (
                  <div className="project-art" aria-hidden="true">
                    <div className="project-art-top">
                      <span>{p.category}</span>
                      <Icon size={18} />
                    </div>
                    <Icon
                      className="project-art-mark"
                      size={150}
                      strokeWidth={1}
                    />
                    <strong>{p.title}</strong>
                    <div className="project-art-caption">
                      <span>{p.technologies.join(" · ")}</span>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={getAssetPath(p.thumbnail)}
                    alt={`${p.title} project preview`}
                    fill
                    sizes="(max-width: 700px) 90vw, 380px"
                    className="project-thumbnail"
                  />
                )}
              </div>
              <div className="project-info">
                <div className="project-title">
                  <h3>{p.title}</h3>
                  <span className="project-year">{p.year}</span>
                  <div className="project-links">
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.title} on GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.title}`}
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <p>{p.description}</p>
              </div>
            </article>
          );
        })}
      </div>
      {filtered.length > PAGE_SIZE && (
        <div className="projects-more">
          <span>
            {String(visible.length).padStart(2, "0")} OF {filtered.length}{" "}
            PROJECTS
          </span>
          <button
            className="action secondary"
            aria-expanded={showAll}
            aria-controls="project-grid"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show less" : "View all projects"}
            {showAll ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
          </button>
        </div>
      )}
    </section>
  );
}
