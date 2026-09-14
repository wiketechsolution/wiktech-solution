import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import Seo from "../components/ui/Seo";
import Reveal from "../components/ui/Reveal";
import ContentNeeded from "../components/ui/ContentNeeded";
import SectionHeader from "../components/ui/Section";
import LogoMarquee from "../components/sections/LogoMarquee";
import TechStackTabs from "../components/sections/TechStackTabs";
import CaseStudyTabs from "../components/sections/CaseStudyTabs";
import AwardsBlock from "../components/sections/AwardsBlock";
import Industries from "../components/sections/Industries";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import Blog from "../components/sections/Blog";
import CTA from "../components/sections/CTA";
import { services } from "../data/services";
import { getServiceDetail } from "../data/serviceDetails";
import { faqs } from "../data/faq";
import { SHOW_PLACEHOLDERS } from "../lib/contentFlags";

/** The 18-section service template from build spec §6, one page per service. */
export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.id === slug);

  // An unknown slug belongs on the catalogue, not on a broken page.
  if (!service) return <Navigate to="/services" replace />;

  const detail = getServiceDetail(service.id);
  // The first three capabilities double as the sub-service cards (spec §6.4).
  const subServices = service.features.slice(0, 3);
  // A section with no supplied content is only worth rendering in development,
  // where its "content needed" note tells us what is outstanding.
  const show = (hasContent: boolean) => hasContent || SHOW_PLACEHOLDERS;

  return (
    <>
      <Seo
        title={service.title}
        description={service.description}
        path={`/services/${service.id}`}
        image={service.image}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: service.title,
            provider: { "@type": "Organization", name: "WikTech Solution" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
              { "@type": "ListItem", position: 3, name: service.title },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.slice(0, 5).map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]}
      />

      {/* 1 — Hero */}
      <section className="on-dark bg-brand-gradient relative overflow-hidden py-20 sm:py-28">
        <span className="ring-motif -bottom-28 -right-24 h-72 w-72" aria-hidden="true" />
        <div className="container-px mx-auto grid max-w-8xl items-center gap-12 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link to="/" className="inline-block py-1.5 hover:text-primary">
                Home
              </Link>
              <span className="px-2" aria-hidden="true">
                ›
              </span>
              <Link to="/services" className="inline-block py-1.5 hover:text-primary">
                Services
              </Link>
              <span className="px-2" aria-hidden="true">
                ›
              </span>
              <span className="text-primary">{service.title}</span>
            </nav>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              {detail.heroLead ?? service.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-hero">
                Request a Quote
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/case-studies" className="btn-hero-secondary">
                See our work
              </Link>
            </div>
          </div>

          <Reveal delay={120}>
            <img
              src={service.image}
              alt={service.title}
              className="h-72 w-full rounded-3xl border border-white/10 object-cover shadow-card sm:h-96"
            />
          </Reveal>
        </div>
      </section>

      {/* 2 — Featured in */}
      <LogoMarquee heading="We're featured in" />

      {/* 3 — Problem and solution */}
      {show(Boolean(detail.problem)) && (
      <section className="section bg-navy-2">
        <div className="container-px mx-auto grid max-w-8xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            {detail.problem ? (
              <div>
                <h2 className="text-3xl font-extrabold sm:text-4xl">{detail.problem.title}</h2>
                {detail.problem.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-ondark">
                    {paragraph}
                  </p>
                ))}
                <Link to="/contact" className="btn-primary mt-8">
                  Request a Quote
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            ) : (
              <ContentNeeded
                label={`the business problem ${service.title} solves`}
                detail="Two or three short paragraphs on the challenge clients arrive with, and how this service answers it."
              />
            )}
          </Reveal>
          <Reveal delay={120}>
            <img src={service.image} alt="" className="h-80 w-full rounded-2xl object-cover" />
          </Reveal>
        </div>
      </section>
      )}

      {/* 4 — Sub-services */}
      <section className="section bg-navy">
        <div className="container-px mx-auto max-w-8xl">
          <SectionHeader
            eyebrow="What's included"
            title={`Inside ${service.title}`}
            description={service.description}
          />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {subServices.map((name, i) => (
              <Reveal key={name} delay={i * 80}>
                <article className="card h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <Check size={20} className="text-primary" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ondark">
                    Included in every {service.title.toLowerCase()} engagement.
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Benefits */}
      {show(Boolean(detail.benefits?.length)) && (
      <section className="section bg-navy-2">
        <div className="container-px mx-auto max-w-8xl">
          <SectionHeader
            eyebrow="Benefits"
            title={`Why clients choose our ${service.title.toLowerCase()}`}
          />
          <div className="mt-14">
            {detail.benefits?.length ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {detail.benefits.map((benefit, i) => (
                  <Reveal key={benefit.title} delay={(i % 3) * 80}>
                    <article className="card h-full p-6">
                      <h3 className="text-lg font-bold">{benefit.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ondark">
                        {benefit.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl">
                <ContentNeeded
                  label={`6 benefits of ${service.title}`}
                  detail="A short title and a sentence or two each — the outcome a client gets, not the task you perform."
                />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* 6 — Offerings */}
      {show(Boolean(detail.offerings?.length)) && (
      <section className="section bg-navy">
        <div className="container-px mx-auto max-w-8xl">
          <SectionHeader eyebrow="Our offering" title="How the work is delivered" />
          <div className="mt-14">
            {detail.offerings?.length ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {detail.offerings.map((offering, i) => (
                  <Reveal key={offering.title} delay={(i % 2) * 80}>
                    <article className="card h-full p-7">
                      <h3 className="text-lg font-bold">{offering.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ondark">
                        {offering.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl">
                <ContentNeeded
                  label={`4 detailed offerings for ${service.title}`}
                  detail="Each needs a title and a full paragraph — the packages or engagement types a client can actually buy."
                />
              </div>
            )}
            <div className="mt-10 text-center">
              <Link to="/contact" className="btn-primary">
                Request a Quote
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 7 — Industries */}
      <Industries />

      {/* 8 — Tech stack */}
      <TechStackTabs stack={detail.techStack} serviceTitle={service.title} />

      {/* 9 — Process */}
      <Process />

      {/* 10 — Case studies */}
      <CaseStudyTabs
        description={`How this work has performed for other businesses.`}
      />

      {/* 11 — Statistics band */}
      {show(Boolean(detail.stats?.length)) && (
      <section className="section on-dark bg-brand-gradient">
        <div className="container-px mx-auto max-w-8xl">
          {detail.stats?.length ? (
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {detail.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-extrabold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl">
              <ContentNeeded
                label="4 figures for the statistics band"
                detail="For example team size, projects delivered, clients served and average rating. These must be your real numbers."
              />
            </div>
          )}
        </div>
      </section>
      )}

      {/* 12 — Testimonials */}
      <Testimonials />

      {/* 13 — Trends */}
      {show(Boolean(detail.trends?.length)) && (
      <section className="section bg-navy-2">
        <div className="container-px mx-auto max-w-8xl">
          <SectionHeader
            eyebrow="Staying ahead"
            title={`Trends shaping ${service.title.toLowerCase()}`}
          />
          <div className="mt-14">
            {detail.trends?.length ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {detail.trends.map((trend, i) => (
                  <Reveal key={trend.title} delay={(i % 4) * 70}>
                    <article className="card flex h-full flex-col p-6">
                      <h3 className="text-base font-bold">{trend.title}</h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ondark">
                        {trend.description}
                      </p>
                      <Link
                        to="/contact"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                      >
                        Consult Now
                        <ArrowUpRight size={14} />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl">
                <ContentNeeded
                  label={`4 industry trends for ${service.title}`}
                  detail="A heading and a couple of sentences each, on where this part of the market is heading."
                />
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* 14 — Awards */}
      <AwardsBlock />

      {/* 15 — FAQ */}
      <FAQ />

      {/* 16 — Contact */}
      <Contact />

      {/* 17 — Industry insight */}
      <Blog />

      {/* 18 — Closing call to action */}
      <CTA />
    </>
  );
}
