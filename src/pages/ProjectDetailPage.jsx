import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, ChevronRight, Layers } from 'lucide-react';
import { GithubIcon as Github } from '../components/SocialIcons';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolio';
import { useSEO } from '../utils/seo';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useSEO({
    title: project ? project.seoTitle : 'Project Not Found | Rajesh S',
    description: project
      ? project.seoDescription
      : 'The requested project could not be found.',
    path: project ? `/projects/${project.slug}` : '/projects',
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@type': project.schemaType || 'SoftwareApplication',
          name: project.name,
          description: project.overview,
          author: {
            '@type': 'Person',
            name: PERSONAL_INFO.fullName,
          },
          ...(project.liveUrl ? { url: project.liveUrl } : {}),
        }
      : null,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main className="py-16 sm:py-24 bg-[#0A0F18]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#9AA9BA] mb-8">
          <Link to="/" className="hover:text-[#55D6BE] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <a href="/#projects" className="hover:text-[#55D6BE] transition-colors">
            Projects
          </a>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#F4F7FB]">{project.name}</span>
        </nav>

        {/* Project Hero */}
        <header className="space-y-4 pb-8 border-b border-[#263449]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-block px-3 py-1 rounded-md text-xs font-mono bg-[#131F30] text-[#55D6BE] border border-[#263449]">
              {project.category}
            </span>
            <span className="inline-block px-3 py-1 rounded-md text-xs font-mono bg-[#111B29] text-[#9AA9BA] border border-[#263449]">
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F7FB]">
            {project.name}
          </h1>
          <p className="text-lg text-[#9AA9BA]">{project.title}</p>

          {project.ownershipNote && (
            <p className="text-xs font-mono text-[#55D6BE]/90 bg-[#173D3A]/40 border border-[#55D6BE]/25 px-3.5 py-2 rounded-lg inline-block">
              {project.ownershipNote}
            </p>
          )}

          <div className="flex flex-wrap gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#55D6BE] text-[#0A0F18] font-semibold text-sm hover:bg-[#55D6BE]/90 transition-all"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#131F30] text-[#F4F7FB] border border-[#263449] hover:border-[#55D6BE]/50 font-semibold text-sm transition-all"
              >
                <Github className="w-4 h-4 text-[#55D6BE]" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
          </div>
        </header>

        <div className="mt-10 space-y-10">
          {/* Summary / Overview */}
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="font-display text-xl font-semibold text-[#F4F7FB] mb-3">
              Project Summary
            </h2>
            <p className="text-base text-[#9AA9BA] leading-relaxed">{project.overview}</p>
          </section>

          {/* Workflow Diagram */}
          {project.workflow && project.workflow.length > 0 && (
            <section aria-labelledby="workflow-heading">
              <h2 id="workflow-heading" className="font-display text-xl font-semibold text-[#F4F7FB] mb-4">
                System Workflow
              </h2>
              <div className="p-5 rounded-2xl bg-[#131F30] border border-[#263449] flex flex-wrap items-center gap-3">
                {project.workflow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="px-3.5 py-2 rounded-lg bg-[#0A0F18] border border-[#263449] text-xs font-mono text-[#F4F7FB]">
                      {step}
                    </span>
                    {idx < project.workflow.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#55D6BE] shrink-0" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section aria-labelledby="problem-heading" className="p-6 rounded-2xl bg-[#131F30] border border-[#263449]">
              <h2 id="problem-heading" className="font-display text-lg font-semibold text-[#F4F7FB] mb-2.5">
                Problem Statement
              </h2>
              <p className="text-sm text-[#9AA9BA] leading-relaxed">{project.problem}</p>
            </section>

            <section aria-labelledby="solution-heading" className="p-6 rounded-2xl bg-[#131F30] border border-[#263449]">
              <h2 id="solution-heading" className="font-display text-lg font-semibold text-[#F4F7FB] mb-2.5">
                Solution
              </h2>
              <p className="text-sm text-[#9AA9BA] leading-relaxed">{project.solution}</p>
            </section>
          </div>

          {/* Key Features */}
          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className="font-display text-xl font-semibold text-[#F4F7FB] mb-3">
              Key Features (Implemented)
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="p-4 rounded-xl bg-[#131F30] border border-[#263449] text-sm text-[#F4F7FB] flex items-start gap-2.5"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#55D6BE] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technology Stack */}
          <section aria-labelledby="tech-heading">
            <h2 id="tech-heading" className="font-display text-xl font-semibold text-[#F4F7FB] mb-3">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-lg text-sm font-mono bg-[#131F30] text-[#55D6BE] border border-[#263449]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Contribution & Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section aria-labelledby="contribution-heading">
              <h2 id="contribution-heading" className="font-display text-lg font-semibold text-[#F4F7FB] mb-2.5">
                My Contribution
              </h2>
              <p className="text-sm text-[#9AA9BA] leading-relaxed">{project.contribution}</p>
            </section>

            {project.challenges && (
              <section aria-labelledby="challenges-heading">
                <h2 id="challenges-heading" className="font-display text-lg font-semibold text-[#F4F7FB] mb-2.5">
                  Challenges &amp; Learning
                </h2>
                <p className="text-sm text-[#9AA9BA] leading-relaxed">{project.challenges}</p>
              </section>
            )}
          </div>

          {/* Planned / Experimental Features */}
          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <section
              aria-labelledby="planned-heading"
              className="p-6 rounded-2xl bg-[#111B29] border border-[#263449]"
            >
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-[#6C8CFF]" aria-hidden="true" />
                <h2 id="planned-heading" className="font-display text-lg font-semibold text-[#F4F7FB]">
                  Planned / Experimental Enhancements
                </h2>
              </div>
              <p className="text-xs font-mono text-[#9AA9BA] mb-4">
                Note: The items below are planned or experimental research directions, not completed features.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.plannedFeatures.map((item) => (
                  <li key={item} className="text-sm text-[#9AA9BA] flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6C8CFF] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Projects */}
          <section aria-labelledby="related-heading" className="pt-8 border-t border-[#263449]">
            <h2 id="related-heading" className="font-display text-xl font-semibold text-[#F4F7FB] mb-5">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/projects/${rel.slug}`}
                  className="p-5 rounded-xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/50 transition-colors"
                >
                  <span className="font-mono text-[11px] text-[#55D6BE]">PROJECT {rel.number}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F4F7FB]">
                    {rel.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#9AA9BA] line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-14 pt-8 border-t border-[#263449]">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#55D6BE] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
