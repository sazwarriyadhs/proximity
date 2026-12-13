import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

type InfoSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export function InfoPage({
  eyebrow,
  title,
  intro,
  sections,
  action
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
  action?: { label: string; href: string };
}) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section className="inner-hero">
          <div className="page-container">
            <span className="eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
        </section>
        <div className="page-container inner-content">
          <div className="content-grid">
            {sections.map((section, index) => (
              <article className="content-card" key={section.title}>
                <span className="content-index">{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
          {action && (
            <div className="inner-action">
              <Link className="button button-primary" href={action.href}>
                {action.label} <span>↗</span>
              </Link>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
