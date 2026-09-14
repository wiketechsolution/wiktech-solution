import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Seo from "../components/ui/Seo";
import Reveal from "../components/ui/Reveal";
import CTA from "../components/sections/CTA";
import { caseStudies } from "../data/caseStudies";

/** A single case study, built entirely from the supplied study data. */
export default function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = caseStudies.findIndex((c) => c.slug === slug);

  if (index === -1) return <Navigate to="/case-studies" replace />;

  const study = caseStudies[index];
  const previous = index > 0 ? caseStudies[index - 1] : null;
  const next = index < caseStudies.length - 1 ? caseStudies[index + 1] : null;

  return (
    <>
      <Seo
        title={study.title}
        description={study.challenge}
        path={`/case-studies/${study.slug}`}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.title,
            description: study.challenge,
            about: study.industry,
            publisher: { "@type": "Organization", name: "WikTech Solution" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Case Studies", item: "/case-studies" },
              { "@type": "ListItem", position: 3, name: study.title },
            ],
          },
        ]}
      />

      {/* Hero */}
      <section className="on-dark bg-brand-gradient relative overflow-hidden py-20 sm:py-24">
        <span className="ring-motif -right-20 -top-24 h-56 w-56" aria-hidden="true" />
        <div className="container-px mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm">
            <Link to="/" className="inline-block py-1.5 hover:text-primary">
              Home
            </Link>
            <span className="px-2" aria-hidden="true">
              ›
            </span>
            <Link to="/case-studies" className="inline-block py-1.5 hover:text-primary">
              Case Studies
            </Link>
          </nav>
          <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wider text-primary">
            {study.industry}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl">{study.title}</h1>
          <p className="mt-5 text-lg leading-relaxed">{study.objective}</p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section className="section bg-navy-2">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Results</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {study.results.map((result, i) => (
              <Reveal key={result.label} delay={i * 90}>
                <div className="card p-7 text-center">
                  <p className="text-3xl font-extrabold text-primary">{result.value}</p>
                  <p className="mt-2 text-sm text-ondark">{result.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The story */}
      <section className="section bg-navy">
        <div className="container-px mx-auto max-w-3xl space-y-12">
          <div>
            <h2 className="text-2xl font-extrabold">The challenge</h2>
            <p className="mt-4 leading-relaxed text-ondark">{study.challenge}</p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold">Our strategy</h2>
            <p className="mt-4 leading-relaxed text-ondark">{study.strategy}</p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold">What we did</h2>
            <ul className="mt-5 space-y-3">
              {study.execution.map((step) => (
                <li key={step} className="flex gap-3 leading-relaxed text-ondark">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold">What the data showed</h2>
            <p className="mt-4 leading-relaxed text-ondark">{study.analytics}</p>
          </div>

          <div className="card p-7">
            <h2 className="text-lg font-bold">What we took away</h2>
            <p className="mt-3 leading-relaxed text-ondark">{study.lessons}</p>
          </div>

          <p className="text-xs text-ondark">
            Figures above are the reported outcome of this engagement. Individual results vary by
            industry, budget and market conditions.
          </p>
        </div>
      </section>

      {/* Previous / next */}
      <section className="border-t border-white/10 bg-navy py-12">
        <div className="container-px mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
          {previous ? (
            <Link
              to={`/case-studies/${previous.slug}`}
              className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-primary"
            >
              <ArrowLeft size={16} />
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/case-studies/${next.slug}`}
              className="inline-flex items-center gap-2 py-1.5 text-right text-sm font-semibold text-primary"
            >
              {next.title}
              <ArrowRight size={16} />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>

      <div className="bg-navy pb-4 text-center">
        <Link to="/contact" className="btn-primary">
          Start a project like this
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <CTA />
    </>
  );
}
