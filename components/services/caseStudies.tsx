import Link from "next/link";
import Image from "next/image";
import type { CaseStudy } from "content/services";
import { visibleProjects } from "content/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// The live URL and category come from content/projects.ts rather than being
// copied into content/services.ts, so a project that changes href or gets
// hidden only has to be edited in one place.
function findProject(title: string) {
  return visibleProjects.find((project) => project.title === title);
}

export default function CaseStudies({
  heading,
  items,
  more,
  cta,
}: {
  heading: string;
  items: CaseStudy[];
  more?: { href: string; label: string };
  cta?: { href: string; label: string };
}) {
  return (
    <section id="case-studies" className="m-section">
      <h2 className="m-h2">{heading}</h2>
      <div className="m-case-list">
        {items.map((study) => {
          const project = findProject(study.projectTitle);
          const title = study.anonymousTitle ?? study.projectTitle;

          const head = (
            <div className="m-case-head">
              <h3 className="m-case-title">{title}</h3>
              {project && (
                <p className="m-project-meta">
                  {project.categories.join(" · ")}
                </p>
              )}
            </div>
          );
          const body = (
            <dl className="m-case-body">
              <dt className="m-case-label">The problem</dt>
              <dd className="m-case-text">{study.problem}</dd>
              <dt className="m-case-label">What I built</dt>
              <dd className="m-case-text">{study.built}</dd>
              <dt className="m-case-label">Where it landed</dt>
              <dd className="m-case-text">{study.result}</dd>
            </dl>
          );

          // No image or link: the title takes the image's column instead.
          if (study.anonymousTitle) {
            return (
              <article key={title} className="m-case">
                {head}
                {body}
              </article>
            );
          }

          return (
            <article key={study.projectTitle} className="m-case">
              {project?.image &&
                (project.href ? (
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="m-case-media"
                    aria-label={`View ${study.projectTitle} project (opens in a new tab)`}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt || project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 520px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>
                ) : (
                  <div className="m-case-media">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt || project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 520px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ))}

              <div className="m-case-content">
                {head}
                {body}

                {project?.href && (
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="m-case-link"
                  >
                    Visit {study.projectTitle}{" "}
                    <ArrowUpRight className="m-icon" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {(more || cta) && (
        <div className="m-section-actions">
          {cta && (
            <a href={cta.href} className="m-btn primary">
              {cta.label}
            </a>
          )}
          {more && (
            <Link href={more.href} className="m-btn ghost">
              {more.label} <ArrowRight className="m-icon" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
