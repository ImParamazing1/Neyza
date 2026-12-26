import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Quote } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import {
  getProjectCaseStudyCover,
  getProjectGallery,
  projects,
} from '../data/projects';
import Header from '../components/Header';
import FooterSection from '../components/FooterSection';
import PresentationViewer from '../components/PresentationViewer';
import Breadcrumbs from '../components/Breadcrumbs';
import BluePeriod from '../components/BluePeriod';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const currentIndex = projects.findIndex((p) => p.id === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  useEffect(() => {
    if (!project) {
      navigate('/work');
    }
  }, [project, navigate]);

  if (!project) return null;

  const heroSrc = getProjectCaseStudyCover(project);
  const projectGallery = getProjectGallery(project);

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#101010] overflow-hidden selection:bg-[#244BFF]/15 font-sans">
      <Helmet>
        <title>{project.title} | Work | neyza.</title>
        <meta name="description" content={project.overview} />
        <link rel="canonical" href={`https://neyza.xyz/work/${project.id}`} />
      </Helmet>

      <Header />

      <main className="pt-28 sm:pt-36">
        {/* Two-column Editorial Intro */}
        <section className="w-full pb-16 lg:pb-24">
          <div className="neyza-container">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/work' },
                { label: project.title },
              ]}
              className="mb-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-12 border-b border-[#DEDEDE]">
              <div className="lg:col-span-8">
                <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-4">
                  {project.category}
                </span>
                <h1 className="font-display text-[clamp(44px,6vw,84px)] font-bold tracking-[-0.045em] leading-[0.94] text-[#101010]">
                  {(() => {
                    const words = project.title.trim().split(' ');
                    const last = words.pop() || '';
                    return (
                      <>
                        {words.length > 0 ? `${words.join(' ')} ` : ''}
                        <span className="whitespace-nowrap inline-block">
                          {last}
                          <BluePeriod />
                        </span>
                      </>
                    );
                  })()}
                </h1>
                <p className="mt-6 text-[18px] sm:text-[20px] text-[#626262] max-w-2xl leading-[1.55]">
                  {project.overview}
                </p>
              </div>

              <dl className="lg:col-span-4 grid grid-cols-1 gap-5 lg:pl-8 lg:border-l border-[#DEDEDE]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-1">
                    {project.isConcept ? 'Type' : 'Client'}
                  </dt>
                  <dd className="text-[15.5px] font-semibold text-[#101010]">{project.name}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-1">
                    Year
                  </dt>
                  <dd className="text-[15.5px] font-semibold text-[#101010]">{project.year}</dd>
                </div>
                {project.labelBadge && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#626262] mb-1">
                      Status
                    </dt>
                    <dd className="text-[15.5px] font-semibold text-[#101010]">{project.labelBadge}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="w-full mt-12 rounded-[8px] overflow-hidden border border-[#DEDEDE] aspect-[16/9] bg-[#101010]">
              <img src={heroSrc} alt={project.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* Project Details */}
        <section className="w-full py-16 lg:py-24 bg-[#F5F5F3] border-y border-[#DEDEDE]">
          <div className="neyza-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-10">
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#626262] mb-4">
                  Capabilities
                </h2>
                <ul className="space-y-2.5">
                  {project.services.map((service) => (
                    <li key={service} className="text-[15.5px] text-[#101010] flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#244BFF]" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#626262] mb-3">
                  Stack &amp; Craft
                </h2>
                <p className="text-[15px] text-[#2A2A2A] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-10 max-w-[700px]">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#244BFF] mb-2">
                  01 · The Challenge
                </span>
                <p className="text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                  {project.challenge}
                </p>
              </div>
              <div className="pt-8 border-t border-[#DEDEDE]">
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#244BFF] mb-2">
                  02 · Strategic Direction
                </span>
                <p className="text-[17.5px] sm:text-[19px] text-[#2A2A2A] leading-[1.7]">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="w-full py-16 lg:py-24 bg-[#FFFFFF]">
          <div className="neyza-container">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 border-b border-[#DEDEDE]">
              {project.results.map((item) => (
                <div key={item.label} className="bg-[#F5F5F3] border border-[#DEDEDE] rounded-[8px] p-8">
                  <div className="text-3xl lg:text-4xl font-display font-bold tracking-[-0.03em] text-[#101010] mb-2">
                    {item.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#626262] uppercase tracking-[0.16em]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {project.clientFeedback && (
              <div className="max-w-3xl mt-12">
                <Quote className="w-7 h-7 mb-5 text-[#244BFF]" />
                <p className="text-xl sm:text-2xl font-display font-medium text-[#101010] leading-relaxed">
                  &ldquo;{project.clientFeedback}&rdquo;
                </p>
                <div className="mt-4 font-mono text-[12px] tracking-[0.16em] uppercase text-[#626262]">
                  — {project.name}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Presentation Viewer */}
        {projectGallery.length > 0 && (
          <section className="w-full pb-20 lg:pb-28 bg-[#FFFFFF]">
            <div className="neyza-container">
              {project.slides && project.slides.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
                  <div>
                    <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-[#244BFF] mb-2">
                      Pitch Deck Preview
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-[-0.03em] text-[#101010]">
                      Complete {project.slides.length}-slide sequence
                    </h2>
                  </div>
                  <p className="text-sm text-[#626262]">
                    Presented in narrative order from Cover through Slide 10.
                  </p>
                </div>
              )}
              <PresentationViewer
                images={projectGallery}
                slides={project.slides}
                projectTitle={project.title}
                accentColor="#244BFF"
              />
            </div>
          </section>
        )}

        {/* Next Project */}
        {nextProject && (
          <Link
            to={`/work/${nextProject.id}`}
            className="relative block w-full py-24 sm:py-32 group bg-[#080808] text-[#FFFFFF] border-t border-[#292929]"
          >
            <div className="neyza-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <div>
                <span className="block font-mono text-[12px] tracking-[0.2em] uppercase text-[#A6A6A6] mb-3">
                  Next Work
                </span>
                <h2 className="font-display text-[clamp(36px,5vw,68px)] font-bold tracking-[-0.04em] leading-none text-[#FFFFFF] group-hover:text-[#244BFF] transition-colors">
                  {nextProject.title}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-[6px] border border-[#292929] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#244BFF] group-hover:border-[#244BFF] transition-colors shrink-0">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        )}
      </main>

      <FooterSection />
    </div>
  );
}
